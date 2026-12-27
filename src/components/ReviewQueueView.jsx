import { useState, useMemo } from 'react';
import { RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { LOCALIZATION_CASES } from '../data/localizationCases';
import { BEDSIDE_PEARLS } from '../data/bedsidePearls';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { TOPIC_MAP } from '../data/topics';
import { LocalizationCard } from './LocalizationCard';
import { BedsidePearlCard } from './BedsidePearlCard';
import { EvidenceCard } from './EvidenceCard';

export function ReviewQueueView({
  evidenceItems = EVIDENCE_ITEMS,
  sessionMode,
  spacedRepetition,
  topicMastery,
  bookmarks,
  completedCards,
  onToggleBookmark,
  onSetTopicMastery,
  onToggleCompleted,
  onRecordAttempt,
  lastSuccessfulSearch,
}) {
  const [activeCardId, setActiveCardId] = useState(null);

  const cardIndex = useMemo(() => {
    const map = new Map();
    evidenceItems.forEach((c) => map.set(c.id, { kind: 'evidence', raw: c, title: `${c.shortName}: ${c.bedsideQuestion}` }));
    LOCALIZATION_CASES.forEach((c) => map.set(c.id, { kind: 'localization', raw: c, title: c.title }));
    BEDSIDE_PEARLS.forEach((c) => map.set(c.id, { kind: 'pearl', raw: c, title: c.title }));
    return map;
  }, [evidenceItems]);

  const now = Date.now();

  const dueMissed = useMemo(() => {
    return Object.values(spacedRepetition)
      .filter((entry) => {
        const dueTime = Date.parse(entry.nextReviewAt);
        return entry.lastResult === 'missed' || (Number.isFinite(dueTime) && dueTime <= now);
      })
      .sort((a, b) => Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt));
  }, [spacedRepetition, now]);

  const upcomingScheduled = useMemo(() => {
    return Object.values(spacedRepetition)
      .filter((entry) => {
        const dueTime = Date.parse(entry.nextReviewAt);
        return entry.lastResult === 'correct' && Number.isFinite(dueTime) && dueTime > now;
      })
      .sort((a, b) => Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt));
  }, [spacedRepetition, now]);

  const weakTopicCards = useMemo(() => {
    const weakTopicIds = new Set(
      Object.entries(topicMastery)
        .filter(([, status]) => status === 'weak')
        .map(([tid]) => tid)
    );
    if (weakTopicIds.size === 0) return [];
    const dueIds = new Set(dueMissed.map((d) => d.cardId));
    return [...cardIndex.entries()]
      .filter(([id, entry]) => !dueIds.has(id) && (weakTopicIds.has(entry.raw.topicId) || weakTopicIds.has(entry.raw.relatedTopicId)))
      .map(([id, entry]) => ({ id, ...entry }));
  }, [topicMastery, dueMissed, cardIndex]);

  const activeEntry = activeCardId ? cardIndex.get(activeCardId) : null;

  return (
    <section className="page-section" aria-labelledby="review-heading">
      <header className="section-header">
        <div>
          <h1 className="page-title" id="review-heading">
            Spaced Repetition Review Queue
          </h1>
          <p className="page-subtitle">
            Missed localization cases and bedside pearls return immediately; correct recalls advance across 1 → 3 → 7 → 14 → 30 day intervals. Topics marked Weak also surface here.
          </p>
        </div>
      </header>

      {activeEntry ? (
        <div className="expanded-card-container">
          <div className="expanded-card-bar">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setActiveCardId(null)}>
              ← Back to Review Queue
            </button>
          </div>
          {activeEntry.kind === 'localization' && (
            <LocalizationCard
              item={activeEntry.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeCardId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {activeEntry.kind === 'pearl' && (
            <BedsidePearlCard
              item={activeEntry.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeCardId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {activeEntry.kind === 'evidence' && (
            <EvidenceCard
              item={activeEntry.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeCardId)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              isCompleted={Boolean(completedCards[activeCardId])}
              onToggleCompleted={onToggleCompleted}
              lastSuccessfulSearch={lastSuccessfulSearch}
            />
          )}
        </div>
      ) : (
        <>
          {/* Due Now */}
          <div className="queue-group">
            <h2 className="queue-heading">
              <AlertCircle size={17} /> Due Now ({dueMissed.length})
            </h2>
            {dueMissed.length === 0 ? (
              <div className="empty-state">
                <CheckCircle2 size={22} />
                <p>
                  No missed questions due right now. Complete a Localization or Bedside Pearl prediction in Today’s Brief—any missed item automatically queues here for spaced repetition.
                </p>
              </div>
            ) : (
              <div className="browse-list">
                {dueMissed.map((entry) => {
                  const card = cardIndex.get(entry.cardId);
                  if (!card) return null;
                  return (
                    <div className="browse-row" key={entry.cardId}>
                      <button
                        type="button"
                        className="browse-row-main"
                        onClick={() => setActiveCardId(entry.cardId)}
                      >
                        <div className="browse-row-tags">
                          <span className="pill pill-weak">
                            {entry.misses > 0 ? `Missed ${entry.misses}×` : 'Due for Review'}
                          </span>
                          <span className="pill pill-neutral">
                            {card.kind === 'localization' ? 'Localization Case' : 'Bedside Pearl'}
                          </span>
                        </div>
                        <h3 className="browse-row-title">{card.title}</h3>
                      </button>
                      <button
                        type="button"
                        className="btn-primary btn-sm"
                        onClick={() => setActiveCardId(entry.cardId)}
                      >
                        <RefreshCw size={14} /> Review
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Weak Topic Reinforcement */}
          {weakTopicCards.length > 0 && (
            <div className="queue-group">
              <h2 className="queue-heading">
                Weak Topic Reinforcement ({weakTopicCards.length})
              </h2>
              <div className="browse-list">
                {weakTopicCards.slice(0, 8).map((card) => {
                  const t = TOPIC_MAP[card.raw.topicId];
                  return (
                    <div className="browse-row" key={card.id}>
                      <button
                        type="button"
                        className="browse-row-main"
                        onClick={() => setActiveCardId(card.id)}
                      >
                        <div className="browse-row-tags">
                          <span className="pill pill-weak">Weak Topic</span>
                          {t && <span className="pill pill-topic">{t.label}</span>}
                        </div>
                        <h3 className="browse-row-title">{card.title}</h3>
                      </button>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => setActiveCardId(card.id)}
                      >
                        Practice
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Upcoming Spaced Repetition Schedule */}
          {upcomingScheduled.length > 0 && (
            <div className="queue-group">
              <h2 className="queue-heading">
                Scheduled Future Reviews ({upcomingScheduled.length})
              </h2>
              <div className="browse-list">
                {upcomingScheduled.map((entry) => {
                  const card = cardIndex.get(entry.cardId);
                  if (!card) return null;
                  return (
                    <div className="browse-row" key={entry.cardId}>
                      <button
                        type="button"
                        className="browse-row-main"
                        onClick={() => setActiveCardId(entry.cardId)}
                      >
                        <div className="browse-row-tags">
                          <span className="pill pill-familiar">
                            Next in {entry.intervalDays}d • Streak {entry.streak}
                          </span>
                        </div>
                        <h3 className="browse-row-title">{card.title}</h3>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
