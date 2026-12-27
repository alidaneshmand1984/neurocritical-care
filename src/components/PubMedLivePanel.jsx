import { useState } from 'react';
import {
  RefreshCw,
  ExternalLink,
  AlertTriangle,
  WifiOff,
  CheckCircle2,
  Search,
  Copy,
  Check,
  Info,
} from 'lucide-react';
import { TOPICS } from '../data/topics';

const LIVE_TOPICS = [
  { id: 'all', label: 'All Neurocritical Care' },
  ...TOPICS.filter((t) => !['anatomy', 'general_icu'].includes(t.id)),
];

function formatTimestamp(iso) {
  if (!iso) return 'Unavailable';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function PubMedLivePanel({
  pubmedState,
  lastSuccessfulSearch,
  weeklySyncMeta,
  onRunWeeklySync,
  onRunSearch,
  onSimulateFailure,
  onSimulateEmpty,
  onGoToFallbackLesson,
}) {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [customQuery, setCustomQuery] = useState('');
  const [expandedPmid, setExpandedPmid] = useState(null);
  const [copiedPmid, setCopiedPmid] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onRunSearch({ topic: selectedTopic, q: customQuery });
  };

  const handleCopyPrompt = async (article) => {
    const prompt = `Summarize bedside neurocritical care implications and limitations of: "${article.title}" (${article.journal}, ${article.pubDate}, PMID ${article.pmid}).`;
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedPmid(article.pmid);
    setTimeout(() => setCopiedPmid(null), 2000);
  };

  return (
    <section className="page-section" aria-labelledby="pubmed-pipeline-heading">
      <header className="section-header">
        <div>
          <h1 className="page-title" id="pubmed-pipeline-heading">
            Live PubMed Evidence Pipeline
          </h1>
          <p className="page-subtitle">
            Queries NCBI PubMed E-utilities automatically every week (and on demand), converting qualifying guidelines, randomized trials, and systematic reviews into verified abstract-grounded cards merged into Today’s Brief and Browse.
          </p>
        </div>
      </header>

      {/* Weekly Automated Evidence Cadence Banner */}
      {weeklySyncMeta && (
        <div className="weekly-sync-card" data-testid="weekly-sync-panel">
          <div className="weekly-sync-info">
            <div className="card-kicker-group">
              <span className="pill pill-new">Weekly Auto-Check Active</span>
              <span className="pill pill-familiar mono">
                +{weeklySyncMeta.dynamicCount} weekly papers merged
              </span>
            </div>
            <p className="weekly-sync-meta">
              Last weekly sync:{' '}
              <strong className="mono">{formatTimestamp(weeklySyncMeta.lastCheckedIso)}</strong>
              <span className="meta-dot">•</span>
              Next scheduled check:{' '}
              <strong className="mono">{formatTimestamp(weeklySyncMeta.nextCheckIso)}</strong>
            </p>
          </div>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={onRunWeeklySync}
            disabled={weeklySyncMeta.syncing}
            data-testid="weekly-sync-now-btn"
          >
            <RefreshCw size={14} className={weeklySyncMeta.syncing ? 'spin' : ''} />
            <span>{weeklySyncMeta.syncing ? 'Scanning Weekly PubMed…' : 'Check Weekly Evidence Now'}</span>
          </button>
        </div>
      )}

      {/* Pipeline Status & Integration Transparency Card */}
      <div className="pipeline-status-card">
        <div className="pipeline-status-row">
          <div className="status-indicator-group">
            {pubmedState.status === 'error' ? (
              <span className="status-badge status-error" data-testid="pubmed-status-error">
                <WifiOff size={14} /> PubMed Search Unavailable
              </span>
            ) : pubmedState.noImportantNewPaper ? (
              <span className="status-badge status-warn">
                <Info size={14} /> No Qualifying New Paper — Foundational Fallback Active
              </span>
            ) : (
              <span className="status-badge status-live" data-testid="pubmed-status-live">
                <CheckCircle2 size={14} /> NCBI PubMed E-utilities Live
              </span>
            )}
            <span className="status-timestamp">
              Last successful search:{' '}
              <strong className="mono">{formatTimestamp(lastSuccessfulSearch)}</strong>
            </span>
          </div>

          <div className="pipeline-test-actions">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => onRunSearch({ topic: selectedTopic, q: customQuery })}
              disabled={pubmedState.loading}
              data-testid="pubmed-refresh-btn"
            >
              <RefreshCw size={14} className={pubmedState.loading ? 'spin' : ''} />
              <span>{pubmedState.loading ? 'Searching…' : 'Refresh Live PubMed'}</span>
            </button>
            <button
              type="button"
              className="btn-danger-outline btn-sm"
              onClick={onSimulateFailure}
              disabled={pubmedState.loading}
              data-testid="simulate-pubmed-failure-btn"
            >
              <WifiOff size={14} />
              <span>Test API Failure State</span>
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={onSimulateEmpty}
              disabled={pubmedState.loading}
              data-testid="simulate-empty-search-btn"
            >
              <span>Test No-New-Paper Fallback</span>
            </button>
          </div>
        </div>

        {/* Source integration honesty grid */}
        <div className="integration-grid">
          <div className="integration-item">
            <span className="integration-name">PubMed E-utilities API</span>
            <span className="pill pill-familiar">Live API</span>
            <p>Retrieves real PMIDs, DOIs, publication dates, publication types, and structured XML abstracts.</p>
          </div>
          <div className="integration-item">
            <span className="integration-name">OpenEvidence</span>
            <span className="pill pill-neutral">External Link + Copy Prompt</span>
            <p>No authorized API connected. Never queried automatically; click through with copyable clinical prompts.</p>
          </div>
          <div className="integration-item">
            <span className="integration-name">UpToDate</span>
            <span className="pill pill-neutral">External Link + Copy Prompt</span>
            <p>No institutional API connected. Never queried automatically; use direct search link with case question.</p>
          </div>
        </div>
      </div>

      {/* Topic & Keyword Filter Form */}
      <form className="pubmed-search-bar" onSubmit={handleSubmit}>
        <select
          aria-label="Filter PubMed by neurocritical care topic"
          value={selectedTopic}
          onChange={(e) => {
            const next = e.target.value;
            setSelectedTopic(next);
            onRunSearch({ topic: next, q: customQuery });
          }}
          className="form-select"
        >
          {LIVE_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>

        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="form-input"
            placeholder="Keyword (e.g., tenecteplase, PbtO2)"
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            aria-label="Optional PubMed search keyword"
          />
        </div>

        <button type="submit" className="btn-secondary" disabled={pubmedState.loading}>
          Run Ranked Search
        </button>
      </form>

      {/* Failure State Banner */}
      {pubmedState.status === 'error' && (
        <div className="failure-panel" role="alert" data-testid="pubmed-failure-panel">
          <div className="failure-panel-head">
            <AlertTriangle size={20} />
            <div>
              <h2>Live Evidence Search Unavailable</h2>
              <p>{pubmedState.error}</p>
            </div>
          </div>
          <div className="failure-panel-meta">
            <span>
              Last verified successful search:{' '}
              <strong className="mono">{formatTimestamp(lastSuccessfulSearch)}</strong>
            </span>
            <span>
              Today’s Brief automatically separated “New Evidence” from “Foundational Review” and loaded a verified Foundational Review lesson so rounds teaching continues uninterrupted.
            </span>
          </div>
          <div className="failure-panel-actions">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => onRunSearch({ topic: selectedTopic, q: customQuery })}
              data-testid="retry-pubmed-btn"
            >
              <RefreshCw size={14} /> Retry Live PubMed Connection
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={onGoToFallbackLesson}
            >
              Open Foundational Fallback in Today’s Brief
            </button>
          </div>
        </div>
      )}

      {/* No Important New Paper State */}
      {pubmedState.status === 'ok' && pubmedState.noImportantNewPaper && (
        <div className="inline-alert alert-warn" role="status" data-testid="pubmed-empty-panel">
          <Info size={18} />
          <div>
            <strong>No qualifying new high-impact paper found for this query.</strong>
            <p>
              Last verified update: <span className="mono">{formatTimestamp(lastSuccessfulSearch)}</span>. Today’s Brief displays a clearly labeled <strong>Foundational Review</strong> lesson instead of padding with low-relevance articles.
            </p>
          </div>
        </div>
      )}

      {/* Ranked Results List */}
      {pubmedState.articles.length > 0 && (
        <div className="pubmed-results-list" data-testid="pubmed-results-list">
          <div className="results-count-bar">
            <span>
              Showing <strong>{pubmedState.articles.length}</strong> live PubMed records ranked by{' '}
              <span className="mono">Design + Journal + Relevance + Recency</span>
            </span>
          </div>

          {pubmedState.articles.map((art) => {
            const isExpanded = expandedPmid === art.pmid;
            return (
              <article className="pubmed-item-card" key={art.pmid}>
                <div className="pubmed-item-top">
                  <div className="card-kicker-group">
                    <span className="pill pill-new">{art.studyDesign}</span>
                    <span className="pill pill-neutral mono">Rank {art.ranking.total}</span>
                    <span className="pubmed-journal">{art.journal}</span>
                    <span className="meta-dot">•</span>
                    <time className="mono pubmed-date">{art.pubDate}</time>
                  </div>
                  <div className="citation-links">
                    <a
                      href={art.pubmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="citation-link"
                    >
                      PMID {art.pmid} <ExternalLink size={12} />
                    </a>
                    {art.doiUrl && (
                      <a
                        href={art.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="citation-link"
                      >
                        DOI <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="pubmed-item-title">{art.title}</h3>
                {art.authors?.length > 0 && (
                  <p className="pubmed-authors">
                    {art.authors.join(', ')}
                    {art.authors.length >= 3 ? ' et al.' : ''} —{' '}
                    <span className="verification-tag">Basis: {art.summaryBasis}</span>
                  </p>
                )}

                <div className="pubmed-score-strip mono">
                  <span>Design +{art.ranking.designScore}</span>
                  <span>Journal +{art.ranking.journalScore}</span>
                  <span>Relevance +{art.ranking.relevanceScore}</span>
                  <span>Recency +{art.ranking.recencyScore}</span>
                </div>

                <div className="pubmed-item-actions">
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => setExpandedPmid(isExpanded ? null : art.pmid)}
                  >
                    {isExpanded ? 'Hide Verified Abstract' : 'Read Verified PubMed Abstract'}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={() => handleCopyPrompt(art)}
                  >
                    {copiedPmid === art.pmid ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedPmid === art.pmid ? 'Copied for OpenEvidence/UpToDate' : 'Copy Consult Question'}</span>
                  </button>
                </div>

                {isExpanded && (
                  <div className="pubmed-abstract-box">
                    {art.abstractSections?.length > 0 ? (
                      art.abstractSections.map((sec, i) => (
                        <p key={i}>
                          {sec.label && <strong>{sec.label}: </strong>}
                          {sec.text}
                        </p>
                      ))
                    ) : (
                      <p className="muted-note">
                        No abstract text was returned by PubMed E-utilities for this citation; open the PMID/DOI link above to inspect the full record.
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
