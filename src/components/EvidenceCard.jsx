import { useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  CheckCircle2,
  Scale,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { TOPIC_MAP } from '../data/topics';

function formatSearchDate(iso) {
  if (!iso) return 'Not yet verified';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function EvidenceCard({
  item,
  sessionMode,
  isBookmarked,
  onToggleBookmark,
  topicMastery,
  onSetTopicMastery,
  isCompleted,
  onToggleCompleted,
  lastSuccessfulSearch,
  fallbackBanner,
}) {
  const [showTeach, setShowTeach] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);
  const [copied, setCopied] = useState(false);

  const topic = TOPIC_MAP[item.topicId];
  const mastery = topicMastery[item.topicId] || null;
  const isFiveMin = sessionMode === '5min';
  const showFullDetails = !isFiveMin || showDeepDive;
  const isFoundational = item.category === 'foundational_review';

  const handleCopyQuestion = async () => {
    try {
      await navigator.clipboard.writeText(item.externalQuestion);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = item.externalQuestion;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <article className="brief-card evidence-card" id={`card-${item.id}`} aria-labelledby={`title-${item.id}`}>
      {/* Card Header */}
      <div className="card-topline">
        <div className="card-kicker-group">
          <span className="card-index">01</span>
          <span className="card-kicker">What’s New in Evidence?</span>
          <span className={`pill ${isFoundational ? 'pill-foundational' : 'pill-new'}`}>
            {isFoundational ? 'Foundational Review' : item.isDynamicWeekly ? 'Weekly Live PubMed' : 'New Evidence'}
          </span>
          <span className="pill pill-neutral">{item.studyDesign}</span>
          {topic && <span className="pill pill-topic">{topic.label}</span>}
        </div>
        <div className="card-actions-inline">
          <button
            type="button"
            className={`icon-btn ${isBookmarked ? 'is-active' : ''}`}
            onClick={() => onToggleBookmark(item.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark evidence card'}
            aria-pressed={isBookmarked}
            data-testid={`bookmark-${item.id}`}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Fallback notice when search failed or returned no important new paper */}
      {fallbackBanner && (
        <div className="inline-alert alert-warn" role="status" data-testid="evidence-fallback-banner">
          <AlertTriangle size={16} />
          <div>
            <strong>{fallbackBanner.title}</strong>
            <p>{fallbackBanner.message}</p>
          </div>
        </div>
      )}

      {/* Bedside Question Headline */}
      <h2 className="card-headline" id={`title-${item.id}`}>
        {item.bedsideQuestion}
      </h2>

      {/* Citation & Verification Strip */}
      <div className="citation-bar">
        <div className="citation-meta">
          <strong className="trial-acronym">{item.shortName}</strong>
          <span className="meta-dot">•</span>
          <span>{item.citation}</span>
          <span className="meta-dot">•</span>
          <span>Published: <time className="mono">{item.publicationDate}</time></span>
        </div>
        <div className="citation-links">
          <a
            href={item.pubmedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="citation-link"
            data-testid={`pmid-link-${item.pmid}`}
          >
            PMID {item.pmid}
            <ExternalLink size={12} />
          </a>
          {item.doiUrl && (
            <a
              href={item.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="citation-link"
            >
              DOI: {item.doi}
              <ExternalLink size={12} />
            </a>
          )}
          <span className="verification-tag">Basis: {item.summaryBasis}</span>
          <span className="verification-tag">
            Last verified search: <span className="mono">{formatSearchDate(lastSuccessfulSearch)}</span>
          </span>
        </div>
      </div>

      {/* 5-Minute Rapid Summary */}
      {isFiveMin && (
        <div className="rapid-summary-box">
          <div className="sublabel">5-Minute Rounds Takeaway</div>
          <p>{item.quickTake5Min}</p>
          <button
            type="button"
            className="text-toggle-btn"
            onClick={() => setShowDeepDive((v) => !v)}
          >
            {showDeepDive ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            {showDeepDive ? 'Hide full PICO & statistical breakdown' : 'Expand full PICO, primary vs exploratory stats & guideline comparison'}
          </button>
        </div>
      )}

      {/* Full 10-Min Breakdown (or expanded in 5-min mode) */}
      {showFullDetails && (
        <>
          <div className="pico-grid">
            <div className="pico-cell">
              <div className="sublabel">Population</div>
              <p>{item.pico.population}</p>
            </div>
            <div className="pico-cell">
              <div className="sublabel">Intervention / Exposure</div>
              <p>{item.pico.intervention}</p>
            </div>
            <div className="pico-cell">
              <div className="sublabel">Comparator</div>
              <p>{item.pico.comparator}</p>
            </div>
            <div className="pico-cell">
              <div className="sublabel">Primary Outcome</div>
              <p>{item.pico.primaryOutcome}</p>
            </div>
            <div className="pico-cell pico-cell-full">
              <div className="sublabel">Principal Limitation</div>
              <p>{item.pico.principalLimitation}</p>
            </div>
          </div>

          {/* Primary vs Subgroup/Exploratory Results */}
          <div className="results-panel">
            <div className="results-header">
              <span className="sublabel-strong">Prespecified Primary Result</span>
              <span className="results-headline">{item.primaryResult.headline}</span>
            </div>
            <div className="metrics-row">
              {item.primaryResult.metrics.map((m) => (
                <div className="metric-box" key={m.label}>
                  <span className="metric-label">{m.label}</span>
                  <span className="metric-value mono">{m.value}</span>
                </div>
              ))}
            </div>
            <p className="results-note">{item.primaryResult.note}</p>

            {item.secondaryExploratory?.length > 0 && (
              <div className="exploratory-block">
                <div className="sublabel">Subgroup, Secondary &amp; Safety Findings (Distinct from Primary Endpoint)</div>
                <ul className="clinical-list">
                  {item.secondaryExploratory.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Guideline Comparison / Conflict Panel */}
          {item.guidelineComparison && (
            <div className="guideline-conflict-box">
              <div className="conflict-header">
                <Scale size={15} />
                <span>Guideline Context &amp; Conflict Check — {item.guidelineComparison.guidelineName}</span>
                <span className="mono conflict-date">({item.guidelineComparison.guidelineDate})</span>
              </div>
              <div className="conflict-grid">
                <div>
                  <div className="sublabel">Guideline / Comparator Stance</div>
                  <p>{item.guidelineComparison.guidelineStance}</p>
                </div>
                <div>
                  <div className="sublabel">New Study Result</div>
                  <p>{item.guidelineComparison.studyResult}</p>
                </div>
                <div className="conflict-span">
                  <div className="sublabel">Are Populations &amp; Outcomes Comparable?</div>
                  <p>{item.guidelineComparison.comparability}</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* What would I do differently on rounds? */}
      <div className={`rounds-action-box ${item.roundsAction.changesPractice ? 'changes-practice' : 'no-change'}`}>
        <div className="rounds-action-header">
          <span className="sublabel-strong">What Would I Do Differently on Rounds?</span>
          <span className={`practice-pill ${item.roundsAction.changesPractice ? 'practice-yes' : 'practice-no'}`}>
            {item.roundsAction.changesPractice ? 'Practice-Changing / Refining' : 'No Routine Practice Change'}
          </span>
        </div>
        <p>{item.roundsAction.summary}</p>
      </div>

      {/* External Reference Consult (OpenEvidence & UpToDate) */}
      <div className="external-consult-box">
        <div className="external-consult-header">
          <span className="sublabel">Optional External Consult (Not Queried Automatically)</span>
          <div className="external-service-links">
            <a
              href="https://www.openevidence.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              OpenEvidence <ExternalLink size={12} />
            </a>
            <a
              href="https://www.uptodate.com/contents/search"
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              UpToDate <ExternalLink size={12} />
            </a>
          </div>
        </div>
        <p className="external-disclaimer">
          No authorized OpenEvidence or UpToDate API is connected; neither service was consulted to generate this summary. Copy this case-specific question to verify directly:
        </p>
        <div className="copy-prompt-row">
          <code className="copy-prompt-text">{item.externalQuestion}</code>
          <button type="button" className="btn-secondary btn-sm" onClick={handleCopyQuestion}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Teach on Rounds + Topic Mastery + Complete */}
      <div className="card-footer">
        <div className="footer-left">
          <button
            type="button"
            className={`btn-teach ${showTeach ? 'is-open' : ''}`}
            onClick={() => setShowTeach((v) => !v)}
            data-testid={`teach-${item.id}`}
          >
            <GraduationCap size={16} />
            <span>{showTeach ? 'Hide Teach on Rounds' : 'Teach on Rounds'}</span>
          </button>

          <div className="mastery-group" role="group" aria-label={`Topic mastery for ${topic?.label || item.topicId}`}>
            <button
              type="button"
              className={`mastery-btn ${mastery === 'familiar' ? 'is-familiar' : ''}`}
              onClick={() => onSetTopicMastery(item.topicId, 'familiar')}
            >
              Familiar
            </button>
            <button
              type="button"
              className={`mastery-btn ${mastery === 'weak' ? 'is-weak' : ''}`}
              onClick={() => onSetTopicMastery(item.topicId, 'weak')}
            >
              Weak
            </button>
          </div>
        </div>

        <button
          type="button"
          className={`btn-complete ${isCompleted ? 'is-done' : ''}`}
          onClick={() => onToggleCompleted(item.id, !isCompleted)}
          data-testid={`complete-${item.id}`}
        >
          <CheckCircle2 size={16} />
          <span>{isCompleted ? 'Reviewed' : 'Mark Reviewed'}</span>
        </button>
      </div>

      {showTeach && (
        <div className="teach-panel" data-testid={`teach-panel-${item.id}`}>
          <div className="teach-block">
            <div className="sublabel">Ask Your Fellow on Rounds</div>
            <p className="teach-question">{item.teachOnRounds.fellowQuestion}</p>
          </div>
          <div className="teach-block">
            <div className="sublabel">Concise Attending Teaching Answer</div>
            <p>{item.teachOnRounds.attendingAnswer}</p>
          </div>
        </div>
      )}
    </article>
  );
}
