import { useState, useMemo } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import { TOPICS, TOPIC_MAP } from '../data/topics';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { LOCALIZATION_CASES } from '../data/localizationCases';
import { BEDSIDE_PEARLS } from '../data/bedsidePearls';
import { EvidenceCard } from './EvidenceCard';
import { LocalizationCard } from './LocalizationCard';
import { BedsidePearlCard } from './BedsidePearlCard';

export function SavedView({
  evidenceItems = EVIDENCE_ITEMS,
  sessionMode,
  bookmarks,
  onToggleBookmark,
  topicMastery,
  onSetTopicMastery,
  completedCards,
  onToggleCompleted,
  onRecordAttempt,
  lastSuccessfulSearch,
}) {
  const [openId, setOpenId] = useState(null);

  const cardLookup = useMemo(() => {
    const map = new Map();
    evidenceItems.forEach((c) =>
      map.set(c.id, {
        kind: 'evidence',
        raw: c,
        title: `${c.shortName}: ${c.bedsideQuestion}`,
        meta: `${c.citation} • PMID ${c.pmid}`,
      })
    );
    LOCALIZATION_CASES.forEach((c) =>
      map.set(c.id, {
        kind: 'localization',
        raw: c,
        title: c.title,
        meta: `${c.domain} • ${c.answer.territory}`,
      })
    );
    BEDSIDE_PEARLS.forEach((c) =>
      map.set(c.id, {
        kind: 'pearl',
        raw: c,
        title: c.title,
        meta: `${c.domain} • ${c.knowledgeLabels.join(' / ')}`,
      })
    );
    return map;
  }, [evidenceItems]);

  const savedCards = bookmarks.map((id) => ({ id, ...cardLookup.get(id) })).filter((c) => c.raw);
  const openCard = openId ? cardLookup.get(openId) : null;

  return (
    <section className="page-section" aria-labelledby="saved-heading">
      <header className="section-header">
        <div>
          <h1 className="page-title" id="saved-heading">
            Saved Bookmarks &amp; Topic Mastery
          </h1>
          <p className="page-subtitle">
            Stored locally on this device (no patient data collected). Bookmarks and topic ratings persist across sessions and guide your review queue.
          </p>
        </div>
      </header>

      {openCard ? (
        <div className="expanded-card-container">
          <div className="expanded-card-bar">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setOpenId(null)}>
              ← Back to Saved Bookmarks
            </button>
          </div>
          {openCard.kind === 'evidence' && (
            <EvidenceCard
              item={openCard.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(openId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              isCompleted={Boolean(completedCards[openId])}
              onToggleCompleted={onToggleCompleted}
              lastSuccessfulSearch={lastSuccessfulSearch}
            />
          )}
          {openCard.kind === 'localization' && (
            <LocalizationCard
              item={openCard.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(openId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {openCard.kind === 'pearl' && (
            <BedsidePearlCard
              item={openCard.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(openId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
        </div>
      ) : (
        <>
          {/* Bookmarked Cards */}
          <div className="queue-group">
            <h2 className="queue-heading">
              <Bookmark size={17} /> Bookmarked Cards ({savedCards.length})
            </h2>
            {savedCards.length === 0 ? (
              <div className="empty-state" data-testid="saved-empty-state">
                <p>No bookmarked cards yet. Tap “Save” on any Evidence, Localization, or Bedside Pearl card to keep it handy for rounds.</p>
              </div>
            ) : (
              <div className="browse-list" data-testid="saved-bookmarks-list">
                {savedCards.map((c) => {
                  const topic = TOPIC_MAP[c.raw.topicId];
                  return (
                    <div className="browse-row" key={c.id} data-testid={`saved-item-${c.id}`}>
                      <button
                        type="button"
                        className="browse-row-main"
                        onClick={() => setOpenId(c.id)}
                      >
                        <div className="browse-row-tags">
                          <span className="pill pill-neutral">
                            {c.kind === 'evidence'
                              ? 'Evidence'
                              : c.kind === 'localization'
                              ? 'Localization'
                              : 'Bedside Pearl'}
                          </span>
                          {topic && <span className="pill pill-topic">{topic.label}</span>}
                        </div>
                        <h3 className="browse-row-title">{c.title}</h3>
                        <p className="browse-row-sub">{c.meta}</p>
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onToggleBookmark(c.id)}
                        aria-label="Remove bookmark"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Topic Familiarity Matrix */}
          <div className="queue-group">
            <h2 className="queue-heading">Topic Familiarity Profile (11 Core Domains)</h2>
            <p className="muted-note">
              Mark topics as <strong>Weak</strong> to prioritize them in your Spaced Repetition Review Queue, or <strong>Familiar</strong> to track attending mastery.
            </p>
            <div className="mastery-matrix">
              {TOPICS.map((t) => {
                const status = topicMastery[t.id] || null;
                return (
                  <div className="mastery-row" key={t.id}>
                    <div>
                      <div className="mastery-topic-name">{t.label}</div>
                      <div className="mastery-topic-group">{t.group}</div>
                    </div>
                    <div className="mastery-group">
                      <button
                        type="button"
                        className={`mastery-btn ${status === 'familiar' ? 'is-familiar' : ''}`}
                        onClick={() => onSetTopicMastery(t.id, 'familiar')}
                      >
                        Familiar
                      </button>
                      <button
                        type="button"
                        className={`mastery-btn ${status === 'weak' ? 'is-weak' : ''}`}
                        onClick={() => onSetTopicMastery(t.id, 'weak')}
                      >
                        Weak
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
