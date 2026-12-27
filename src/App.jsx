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
  WifiOff,
  CheckCircle2,
  Clock,
  Info,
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

function formatShortDate(iso) {
  if (!iso) return 'Not yet verified';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function App() {
  const {
    state,
    setSessionMode,
    toggleTheme,
    stepBrief,
    toggleBookmark,
    setTopicMastery,
    markCardCompleted,
    recordQuizAttempt,
    setLastSuccessfulSearch,
  } = useLearningState();

  const [activeTab, setActiveTab] = useState('brief'); // 'brief' | 'pubmed' | 'review' | 'browse' | 'saved'
  const [pubmedState, setPubmedState] = useState({
    loading: true,
    status: 'idle', // 'idle' | 'ok' | 'error'
    error: null,
    noImportantNewPaper: false,
    articles: [],
  });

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

        // Static hosting (GitHub Pages) or fallback: call CORS-enabled NCBI PubMed E-utilities directly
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
      } catch (err) {
        setPubmedState({
          loading: false,
          status: 'error',
          error: err.message || 'Unable to reach NCBI PubMed E-utilities API.',
          noImportantNewPaper: false,
          articles: [],
        });
      }
    },
    [setLastSuccessfulSearch]
  );

  useEffect(() => {
    runPubmedSearch({ topic: 'all' });
  }, [runPubmedSearch]);

  // Separate New Evidence vs Foundational Review pools
  const newEvidencePool = useMemo(
    () => EVIDENCE_ITEMS.filter((e) => e.category === 'new_evidence'),
    []
  );
  const foundationalPool = useMemo(
    () => EVIDENCE_ITEMS.filter((e) => e.category === 'foundational_review'),
    []
  );

  // Determine whether Today's Brief Card 1 should show a clearly labeled Foundational Review fallback
  const useFoundationalFallback =
    pubmedState.status === 'error' ||
    (pubmedState.status === 'ok' && pubmedState.noImportantNewPaper);

  const todayEvidence = useFoundationalFallback
    ? foundationalPool[state.briefOffset % foundationalPool.length]
    : newEvidencePool[state.briefOffset % newEvidencePool.length];

  const todayLocalization = LOCALIZATION_CASES[state.briefOffset % LOCALIZATION_CASES.length];
  const todayPearl = BEDSIDE_PEARLS[state.briefOffset % BEDSIDE_PEARLS.length];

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
                    <span>Fellowship Level</span>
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
                      {state.briefOffset === 0 ? 'Today' : `Rotation +${state.briefOffset}`}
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
                </div>
              </div>

              {/* Compact Progress + Evidence Pipeline Status Strip */}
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
                        PubMed Live • Verified {formatShortDate(state.lastSuccessfulSearch)}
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
                lastSuccessfulSearch={state.lastSuccessfulSearch}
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
            lastSuccessfulSearch={state.lastSuccessfulSearch}
            onRunSearch={(opts) => runPubmedSearch(opts)}
            onSimulateFailure={() => runPubmedSearch({ simulateFailure: true })}
            onSimulateEmpty={() => runPubmedSearch({ simulateEmpty: true })}
            onGoToFallbackLesson={() => setActiveTab('brief')}
          />
        )}

        {activeTab === 'review' && (
          <ReviewQueueView
            sessionMode={state.sessionMode}
            spacedRepetition={state.spacedRepetition}
            topicMastery={state.topicMastery}
            bookmarks={state.bookmarks}
            completedCards={state.completedCards}
            onToggleBookmark={toggleBookmark}
            onSetTopicMastery={setTopicMastery}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={state.lastSuccessfulSearch}
          />
        )}

        {activeTab === 'browse' && (
          <BrowseView
            sessionMode={state.sessionMode}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            topicMastery={state.topicMastery}
            onSetTopicMastery={setTopicMastery}
            completedCards={state.completedCards}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={state.lastSuccessfulSearch}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            sessionMode={state.sessionMode}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            topicMastery={state.topicMastery}
            onSetTopicMastery={setTopicMastery}
            completedCards={state.completedCards}
            onToggleCompleted={markCardCompleted}
            onRecordAttempt={recordQuizAttempt}
            lastSuccessfulSearch={state.lastSuccessfulSearch}
          />
        )}

        <footer className="app-footer">
          <p>
            <strong>Neurocritical Care</strong> — Personal continuing medical education using fictional teaching vignettes. No patient data (PHI) is collected or stored; progress saves locally in this browser.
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
