import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  BookOpen,
  Rss,
  RotateCw,
  Compass,
  Bookmark,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  WifiOff,
  CheckCircle2,
  Clock,
  Info,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { EvidenceCard } from './components/EvidenceCard';
import { LocalizationCard } from './components/LocalizationCard';
import { BedsidePearlCard } from './components/BedsidePearlCard';
import { PubMedLivePanel } from './components/PubMedLivePanel';
import { BrowseView } from './components/BrowseView';
import { ReviewQueueView } from './components/ReviewQueueView';
import { SavedView } from './components/SavedView';
import { useLearningState } from './hooks/useLearningState';
import { EVIDENCE_ITEMS } from './data/evidenceItems';
import { LOCALIZATION_CASES } from './data/localizationCases';
import { BEDSIDE_PEARLS } from './data/bedsidePearls';
import { searchRecentPubmed } from './utils/pubmedClient';
import {
  articleToDynamicEvidenceCard,
  isWeeklyCheckDue,
  getNextWeeklyCheckIso,
} from './utils/weeklyEvidenceEngine';

function formatShortDate(iso) {
  if (!iso) return 'Not yet verified';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Deterministic daily calendar seed so Today's Brief advances automatically each day
function getTodayDayIndex() {
  const now = new Date();
  const utcDay = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor(utcDay / (24 * 60 * 60 * 1000));
}

export default function App() {
  const {
    state,
    setSessionMode,
    toggleTheme,
    stepBrief,
    setBriefOffset,
    toggleBookmark,
    setTopicMastery,
    markCardCompleted,
    recordQuizAttempt,
    setLastSuccessfulSearch,
    saveWeeklySync,
  } = useLearningState();

  const [activeTab, setActiveTab] = useState('brief'); // 'brief' | 'pubmed' | 'review' | 'browse' | 'saved'
  const [evidenceFilter, setEvidenceFilter] = useState('all'); // 'all' | 'weekly' | 'curated'
  const [bundledWeekly, setBundledWeekly] = useState({ generatedAt: null, cards: [] });
  const [weeklySyncing, setWeeklySyncing] = useState(false);

  const [pubmedState, setPubmedState] = useState({
    loading: true,
    status: 'idle', // 'idle' | 'ok' | 'error'
    error: null,
    noImportantNewPaper: false,
    articles: [],
  });

  const curatedPmids = useMemo(() => new Set(EVIDENCE_ITEMS.map((e) => String(e.pmid))), []);

  const runPubmedSearch = useCallback(
    async ({ topic = 'all', q = '', simulateFailure = false, simulateEmpty = false } = {}) => {
      setPubmedState((prev) => ({ ...prev, loading: true, error: null }));

      const isStaticHost =
        typeof window !== 'undefined' &&
        !['localhost', '127.0.0.1'].includes(window.location.hostname);

      try {
        let data;
        if (!isStaticHost) {
          const params = new URLSearchParams({ topic, retmax: '10' });
          if (q) params.set('q', q);
          if (simulateFailure) params.set('simulate_failure', '1');
          if (simulateEmpty) params.set('simulate_empty', '1');
          const res = await fetch(`/api/pubmed/recent?${params.toString()}`);
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            data = await res.json();
            if (!res.ok || data.status === 'error') {
              throw new Error(data.error || 'Unable to reach NCBI PubMed E-utilities API.');
            }
          }
        }

        if (!data) {
          data = await searchRecentPubmed({
            topic,
            customQuery: q,
            retmax: 10,
            simulateFailure,
            simulateEmpty,
          });
        }

        if (data.lastSuccessfulSearch) {
          setLastSuccessfulSearch(data.lastSuccessfulSearch);
        }
        setPubmedState({
          loading: false,
          status: 'ok',
          error: null,
          noImportantNewPaper: Boolean(data.noImportantNewPaper),
          articles: Array.isArray(data.articles) ? data.articles : [],
        });
        return data;
      } catch (err) {
        setPubmedState({
          loading: false,
          status: 'error',
          error: err.message || 'Unable to reach NCBI PubMed E-utilities API.',
          noImportantNewPaper: false,
          articles: [],
        });
        return null;
      }
    },
    [setLastSuccessfulSearch]
  );

  // Weekly automated PubMed evidence check (scans key domains and converts new high-rank papers into structured cards)
  const runWeeklyEvidenceSync = useCallback(async () => {
    setWeeklySyncing(true);
    try {
      const scanTopics = ['all', 'ich', 'sah', 'ischemic_stroke', 'tbi'];
      const discovered = new Map();

      for (const topic of scanTopics) {
        try {
          const data = await searchRecentPubmed({ topic, retmax: 8 });
          for (const art of data.articles || []) {
            if (!art.pmid || curatedPmids.has(String(art.pmid))) continue;
            if (!art.hasAbstract) continue;
            if (/\bpediatric\b|\bpaediatric\b|\bchildren\b|\bneonatal\b|\binfant\b/i.test(art.title)) {
              continue;
            }
            const existing = discovered.get(art.pmid);
            if (!existing || (art.ranking?.total || 0) > (existing.ranking?.total || 0)) {
              discovered.set(art.pmid, art);
            }
          }
        } catch {
          // Continue scanning other topics even if one rate-limits
        }
        await new Promise((r) => setTimeout(r, 420));
      }

      const nowIso = new Date().toISOString();
      const newCards = [...discovered.values()]
        .sort((a, b) => (b.ranking?.total || 0) - (a.ranking?.total || 0))
        .slice(0, 12)
        .map((art) => articleToDynamicEvidenceCard(art, nowIso));

      if (newCards.length > 0) {
        saveWeeklySync(newCards, nowIso);
      } else {
        saveWeeklySync([], nowIso);
      }
    } finally {
      setWeeklySyncing(false);
    }
  }, [curatedPmids, saveWeeklySync]);

  // Startup: (1) load pre-synced weekly JSON feed, (2) run live PubMed check, (3) auto-trigger weekly browser check if >=7 days old
  useEffect(() => {
    let cancelled = false;

    async function initEvidence() {
      let bundledTimestamp = null;
      try {
        const res = await fetch('./data/weekly-evidence.json', { cache: 'no-cache' });
        if (res.ok) {
          const json = await res.json();
          if (!cancelled && Array.isArray(json.cards)) {
            bundledTimestamp = json.generatedAt || null;
            setBundledWeekly({ generatedAt: bundledTimestamp, cards: json.cards });
            if (bundledTimestamp) {
              setLastSuccessfulSearch(bundledTimestamp);
            }
          }
        }
      } catch {
        // Offline or missing static feed; live PubMed check below will handle it
      }

      await runPubmedSearch({ topic: 'all' });

      // Determine latest weekly sync timestamp across bundled GitHub Actions feed & browser localStorage
      const localTs = Date.parse(state.weeklySync?.lastCheckedIso || '') || 0;
      const bundledTs = Date.parse(bundledTimestamp || '') || 0;
      const latestIso =
        Math.max(localTs, bundledTs) > 0
          ? new Date(Math.max(localTs, bundledTs)).toISOString()
          : null;

      if (!cancelled && isWeeklyCheckDue(latestIso)) {
        runWeeklyEvidenceSync();
      }
    }

    initEvidence();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Merge curated + bundled weekly + browser-synced weekly cards (deduplicated by PMID)
  const weeklyDynamicCards = useMemo(() => {
    const byPmid = new Map();
    for (const c of bundledWeekly.cards || []) {
      if (c?.pmid && !curatedPmids.has(String(c.pmid))) byPmid.set(String(c.pmid), c);
    }
    for (const c of state.weeklySync?.cards || []) {
      if (c?.pmid && !curatedPmids.has(String(c.pmid))) byPmid.set(String(c.pmid), c);
    }
    return [...byPmid.values()].sort((a, b) => (b.rankScore || 0) - (a.rankScore || 0));
  }, [bundledWeekly.cards, state.weeklySync?.cards, curatedPmids]);

  const allEvidenceItems = useMemo(
    () => [...EVIDENCE_ITEMS, ...weeklyDynamicCards],
    [weeklyDynamicCards]
  );

  const curatedNewPool = useMemo(
    () => EVIDENCE_ITEMS.filter((e) => e.category === 'new_evidence'),
    []
  );
  const foundationalPool = useMemo(
    () => EVIDENCE_ITEMS.filter((e) => e.category === 'foundational_review'),
    []
  );

  // Interleave curated landmark evidence & weekly live PubMed picks so Today's Brief stays dynamic
  const interleavedNewEvidencePool = useMemo(() => {
    if (evidenceFilter === 'weekly' && weeklyDynamicCards.length > 0) {
      return weeklyDynamicCards;
    }
    if (evidenceFilter === 'curated') {
      return curatedNewPool;
    }
    const out = [];
    const maxLen = Math.max(curatedNewPool.length, weeklyDynamicCards.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (i < curatedNewPool.length) out.push(curatedNewPool[i]);
      if (i < weeklyDynamicCards.length) out.push(weeklyDynamicCards[i]);
    }
    return out;
  }, [evidenceFilter, curatedNewPool, weeklyDynamicCards]);

  // Prioritize topics marked Weak in localization/pearl order while keeping smooth daily calendar rotation
  const daySeed = useMemo(() => getTodayDayIndex(), []);
  const rotationIndex = daySeed + state.briefOffset;

  const useFoundationalFallback =
    pubmedState.status === 'error' ||
    (pubmedState.status === 'ok' && pubmedState.noImportantNewPaper);

  const todayEvidence = useFoundationalFallback
    ? foundationalPool[rotationIndex % foundationalPool.length]
    : interleavedNewEvidencePool[rotationIndex % interleavedNewEvidencePool.length];

  const todayLocalization = LOCALIZATION_CASES[rotationIndex % LOCALIZATION_CASES.length];
  const todayPearl = BEDSIDE_PEARLS[rotationIndex % BEDSIDE_PEARLS.length];

  const handleShuffleBrief = () => {
    const jump = 1 + Math.floor(Math.random() * 5);
    setBriefOffset(state.briefOffset + jump);
  };

  const latestWeeklyCheckIso = useMemo(() => {
    const a = Date.parse(state.weeklySync?.lastCheckedIso || '') || 0;
    const b = Date.parse(bundledWeekly.generatedAt || '') || 0;
    const latest = Math.max(a, b);
    return latest > 0 ? new Date(latest).toISOString() : state.lastSuccessfulSearch;
  }, [state.weeklySync?.lastCheckedIso, bundledWeekly.generatedAt, state.lastSuccessfulSearch]);

  const weeklySyncMeta = useMemo(
    () => ({
      dynamicCount: weeklyDynamicCards.length,
      lastCheckedIso: latestWeeklyCheckIso,
      nextCheckIso: getNextWeeklyCheckIso(latestWeeklyCheckIso),
      syncing: weeklySyncing,
    }),
    [weeklyDynamicCards.length, latestWeeklyCheckIso, weeklySyncing]
  );

  const fallbackBanner = useMemo(() => {
    if (pubmedState.status === 'error') {
      return {
        title: 'Live PubMed Search Unavailable — Showing Foundational Review Lesson',
        message: `${pubmedState.error} Last verified search: ${formatShortDate(
          state.lastSuccessfulSearch
        )}. Showing a verified Foundational Review lesson while live search recovers.`,
      };
    }
    if (pubmedState.status === 'ok' && pubmedState.noImportantNewPaper) {
      return {
        title: 'No Qualifying New Paper Found — Showing Foundational Review Lesson',
        message: `Last verified search: ${formatShortDate(
          state.lastSuccessfulSearch
        )}. Rather than filling today’s brief with low-relevance papers, today uses a clearly labeled Foundational Review.`,
      };
    }
    return null;
  }, [pubmedState, state.lastSuccessfulSearch]);

  const briefCompletedCount = [
    todayEvidence.id,
    todayLocalization.id,
    todayPearl.id,
  ].filter((id) => Boolean(state.completedCards[id])).length;

  const dueReviewCount = useMemo(() => {
    const now = Date.now();
    return Object.values(state.spacedRepetition).filter((entry) => {
      const due = Date.parse(entry.nextReviewAt);
      return entry.lastResult === 'missed' || (Number.isFinite(due) && due <= now);
    }).length;
  }, [state.spacedRepetition]);

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const navItems = [
    { id: 'brief', label: 'Today’s Brief', icon: BookOpen, badge: null },
    { id: 'pubmed', label: 'Live PubMed', icon: Rss, badge: pubmedState.status === 'error' ? '!' : null },
    { id: 'review', label: 'Review', icon: RotateCw, badge: dueReviewCount > 0 ? dueReviewCount : null },
    { id: 'browse', label: 'Browse', icon: Compass, badge: null },
    { id: 'saved', label: 'Saved', icon: Bookmark, badge: state.bookmarks.length > 0 ? state.bookmarks.length : null },
  ];

  return (
    <div className="app-shell">
      {/* Top Clinical Navigation Bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => setActiveTab('brief')}
            aria-label="Neurocritical Care home"
          >
            <BrandLogo size={38} />
            <div className="brand-text">
              <span className="brand-name">Neurocritical Care</span>
              <span className="brand-tagline">Attending Rounds CME</span>
            </div>
          </button>

          {/* Desktop inline nav */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((nav) => {
              const Icon = nav.icon;
              return (
                <button
                  key={nav.id}
                  type="button"
                  className={`nav-tab ${activeTab === nav.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(nav.id)}
                  data-testid={`nav-${nav.id}`}
                >
                  <Icon size={15} />
                  <span>{nav.label}</span>
                  {nav.badge !== null && (
                    <span className={`nav-badge ${nav.badge === '!' ? 'badge-alert' : ''}`}>
                      {nav.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: 5-min / 10-min + Night Float Toggle */}
          <div className="topbar-controls">
            <div className="segmented-toggle" role="group" aria-label="Session duration">
              <button
                type="button"
                className={`seg-btn ${state.sessionMode === '5min' ? 'is-active' : ''}`}
                onClick={() => setSessionMode('5min')}
                data-testid="mode-5min"
              >
                5 min
              </button>
              <button
                type="button"
                className={`seg-btn ${state.sessionMode === '10min' ? 'is-active' : ''}`}
                onClick={() => setSessionMode('10min')}
                data-testid="mode-10min"
              >
                10 min
              </button>
            </div>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={state.theme === 'dark' ? 'Switch to light rounds theme' : 'Switch to night float dark theme'}
              title={state.theme === 'dark' ? 'Day Rounds Mode' : 'Night Float Mode'}
            >
              {state.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="main-container">
        {activeTab === 'brief' && (
          <section className="brief-page" aria-labelledby="brief-page-heading">
            {/* Editorial Daily Brief Masthead */}
            <header className="brief-masthead">
              <div className="masthead-top">
                <div>
                  <div className="masthead-date">
                    <Clock size={13} />
                    <span>{todayFormatted}</span>
                    <span className="meta-dot">•</span>
                    <span>
                      {allEvidenceItems.length} Evidence • {LOCALIZATION_CASES.length} Cases • {BEDSIDE_PEARLS.length} Pearls
                    </span>
                  </div>
                  <h1 className="page-title" id="brief-page-heading">
                    {state.sessionMode === '5min'
                      ? 'Today’s 5-Minute Brief'
                      : 'Today’s 10-Minute Brief'}
                  </h1>
                </div>

                <div className="masthead-actions">
                  <div className="rotation-stepper" role="group" aria-label="Brief rotation switcher">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => stepBrief(-1)}
                      disabled={state.briefOffset === 0}
                      aria-label="Previous brief"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="stepper-label mono">
                      {state.briefOffset === 0 ? 'Today' : `Brief +${state.briefOffset}`}
                    </span>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => stepBrief(1)}
                      aria-label="Next rotation brief"
                      data-testid="next-brief-btn"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={handleShuffleBrief}
                    title="Load a fresh combination of evidence, localization case, and bedside pearl"
                    data-testid="shuffle-brief-btn"
                  >
                    <Shuffle size={14} />
                    <span>New Mix</span>
                  </button>
                </div>
              </div>

              {/* Compact Progress + Weekly Sync + Evidence Pipeline Status Strip */}
              <div className="brief-status-strip">
                <div className="brief-progress-pill" data-testid="brief-progress">
                  <span className="progress-track" aria-hidden="true">
                    <span
                      className="progress-fill"
                      style={{ width: `${(briefCompletedCount / 3) * 100}%` }}
                    />
                  </span>
                  <span className="mono">{briefCompletedCount} / 3 completed</span>
                </div>

                <div className="pipeline-inline-status">
                  {weeklyDynamicCards.length > 0 && !useFoundationalFallback && (
                    <div className="brief-source-pills" role="group" aria-label="Evidence stream filter">
                      <button
                        type="button"
                        className={`mini-pill-btn ${evidenceFilter === 'all' ? 'is-active' : ''}`}
                        onClick={() => setEvidenceFilter('all')}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        className={`mini-pill-btn ${evidenceFilter === 'weekly' ? 'is-active' : ''}`}
                        onClick={() => setEvidenceFilter('weekly')}
                        data-testid="filter-weekly-brief"
                      >
                        <Sparkles size={11} /> Weekly ({weeklyDynamicCards.length})
                      </button>
                      <button
                        type="button"
                        className={`mini-pill-btn ${evidenceFilter === 'curated' ? 'is-active' : ''}`}
                        onClick={() => setEvidenceFilter('curated')}
                      >
                        Landmarks
                      </button>
                    </div>
                  )}

                  {pubmedState.status === 'error' ? (
                    <button
                      type="button"
                      className="inline-status-btn is-error"
                      onClick={() => setActiveTab('pubmed')}
                      data-testid="masthead-error-status"
                    >
                      <WifiOff size={13} />
                      <span>PubMed unavailable • Fallback active</span>
                    </button>
                  ) : pubmedState.noImportantNewPaper ? (
                    <button
                      type="button"
                      className="inline-status-btn is-warn"
                      onClick={() => setActiveTab('pubmed')}
                    >
                      <Info size={13} />
                      <span>No qualifying new paper • Foundational review</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="inline-status-btn is-live"
                      onClick={() => setActiveTab('pubmed')}
                      data-testid="masthead-live-status"
                    >
                      <CheckCircle2 size={13} />
                      <span>
                        Weekly PubMed Sync • {formatShortDate(latestWeeklyCheckIso)}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </header>

            {/* The Three Independently Usable Brief Cards */}
            <div className="brief-cards-stack">
              <EvidenceCard
                item={todayEvidence}
                sessionMode={state.sessionMode}
                isBookmarked={state.bookmarks.includes(todayEvidence.id)}
                onToggleBookmark={toggleBookmark}
                topicMastery={state.topicMastery}
                onSetTopicMastery={setTopicMastery}
                isCompleted={Boolean(state.completedCards[todayEvidence.id])}
                onToggleCompleted={markCardCompleted}
                lastSuccessfulSearch={latestWeeklyCheckIso}
                fallbackBanner={fallbackBanner}
              />

              <LocalizationCard
                item={todayLocalization}
                sessionMode={state.sessionMode}
                isBookmarked={state.bookmarks.includes(todayLocalization.id)}
                onToggleBookmark={toggleBookmark}
                topicMastery={state.topicMastery}
                onSetTopicMastery={setTopicMastery}
                onRecordAttempt={recordQuizAttempt}
              />

              <BedsidePearlCard
                item={todayPearl}
                sessionMode={state.sessionMode}
                isBookmarked={state.bookmarks.includes(todayPearl.id)}
                onToggleBookmark={toggleBookmark}
                topicMastery={state.topicMastery}
                onSetTopicMastery={setTopicMastery}
                onRecordAttempt={recordQuizAttempt}
              />
            </div>
          </section>
        )}

        {activeTab === 'pubmed' && (
          <PubMedLivePanel
            pubmedState={pubmedState}
            lastSuccessfulSearch={latestWeeklyCheckIso}
            weeklySyncMeta={weeklySyncMeta}
            onRunWeeklySync={runWeeklyEvidenceSync}
            onRunSearch={(opts) => runPubmedSearch(opts)}
            onSimulateFailure={() => runPubmedSearch({ simulateFailure: true })}
            onSimulateEmpty={() => runPubmedSearch({ simulateEmpty: true })}
            onGoToFallbackLesson={() => setActiveTab('brief')}
          />
        )}

        {activeTab === 'review' && (
          <ReviewQueueView
            evidenceItems={allEvidenceItems}
            sessionMode={state.sessionMode}
            spacedRepetition={state.spacedRepetition}
            topicMastery={state.topicMastery}
            bookmarks={state.bookmarks}
            completedCards={state.completedCards}
            onToggleBookmark={toggleBookmark}
            onSetTopicMastery={setTopicMastery}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={latestWeeklyCheckIso}
          />
        )}

        {activeTab === 'browse' && (
          <BrowseView
            evidenceItems={allEvidenceItems}
            sessionMode={state.sessionMode}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            topicMastery={state.topicMastery}
            onSetTopicMastery={setTopicMastery}
            completedCards={state.completedCards}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={latestWeeklyCheckIso}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            evidenceItems={allEvidenceItems}
            sessionMode={state.sessionMode}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            topicMastery={state.topicMastery}
            onSetTopicMastery={setTopicMastery}
            completedCards={state.completedCards}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={latestWeeklyCheckIso}
          />
        )}

        <footer className="app-footer">
          <p>
            <strong>Neurocritical Care</strong> — Personal continuing medical education using fictional teaching vignettes. No patient data (PHI) is collected or stored; progress &amp; weekly PubMed discoveries save locally in this browser.
          </p>
        </footer>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {navItems.map((nav) => {
          const Icon = nav.icon;
          return (
            <button
              key={nav.id}
              type="button"
              className={`mobile-nav-btn ${activeTab === nav.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(nav.id)}
            >
              <span className="mobile-nav-icon-wrap">
                <Icon size={19} />
                {nav.badge !== null && (
                  <span className={`nav-badge ${nav.badge === '!' ? 'badge-alert' : ''}`}>
                    {nav.badge}
                  </span>
                )}
              </span>
              <span>{nav.label.replace('Today’s ', '')}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
