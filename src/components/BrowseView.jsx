import { useState, useMemo } from 'react';
import { Search, Bookmark } from 'lucide-react';
import { TOPICS, TOPIC_MAP, EVIDENCE_TYPES } from '../data/topics';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { LOCALIZATION_CASES } from '../data/localizationCases';
import { BEDSIDE_PEARLS } from '../data/bedsidePearls';
import { EvidenceCard } from './EvidenceCard';
import { LocalizationCard } from './LocalizationCard';
import { BedsidePearlCard } from './BedsidePearlCard';

export function BrowseView({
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
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [query, setQuery] = useState('');
  const [activeItem, setActiveItem] = useState(null);

  const allCards = useMemo(() => {
    const ev = evidenceItems.map((item) => ({
      id: item.id,
      kind: 'evidence',
      isDynamicWeekly: Boolean(item.isDynamicWeekly),
      title: `${item.shortName}: ${item.bedsideQuestion}`,
      subtitle: `${item.citation} • PMID ${item.pmid}`,
      topicId: item.topicId,
      evidenceType: item.isDynamicWeekly
        ? 'Weekly Live PubMed'
        : item.category === 'foundational_review'
        ? 'Foundational Review'
        : item.studyDesign,
      secondaryType: item.studyDesign,
      searchText: `${item.shortName} ${item.bedsideQuestion} ${item.citation} ${item.pmid} ${item.pico.population}`.toLowerCase(),
      raw: item,
    }));
    const loc = LOCALIZATION_CASES.map((item) => ({
      id: item.id,
      kind: 'localization',
      title: item.title,
      subtitle: `${item.domain} • ${item.answer.territory}`,
      topicId: item.topicId,
      relatedTopicId: item.relatedTopicId,
      evidenceType: 'Localization Case',
      searchText: `${item.title} ${item.domain} ${item.vignette} ${item.answer.structure} ${item.answer.territory}`.toLowerCase(),
      raw: item,
    }));
    const prl = BEDSIDE_PEARLS.map((item) => ({
      id: item.id,
      kind: 'pearl',
      title: item.title,
      subtitle: `${item.domain} • ${item.knowledgeLabels.join(' / ')}`,
      topicId: item.topicId,
      relatedTopicId: item.relatedTopicId,
      evidenceType: 'Bedside Pearl',
      searchText: `${item.title} ${item.domain} ${item.scenario} ${item.physiology}`.toLowerCase(),
      raw: item,
    }));
    return [...ev, ...loc, ...prl];
  }, [evidenceItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCards.filter((c) => {
      const topicOk =
        selectedTopic === 'all' ||
        c.topicId === selectedTopic ||
        c.relatedTopicId === selectedTopic;
      const typeOk =
        selectedType === 'all' ||
        c.evidenceType === selectedType ||
        c.secondaryType === selectedType;
      const qOk = !q || c.searchText.includes(q);
      return topicOk && typeOk && qOk;
    });
  }, [allCards, selectedTopic, selectedType, query]);

  return (
    <section className="page-section" aria-labelledby="browse-heading">
      <header className="section-header">
        <div>
          <h1 className="page-title" id="browse-heading">
            Browse by Topic &amp; Evidence Type
          </h1>
          <p className="page-subtitle">
            All {allCards.length} fellowship-level teaching cards (including dynamically synced weekly PubMed updates) across 11 neurocritical care, neuroanatomy, and general ICU domains.
          </p>
        </div>
      </header>

      {/* Filter Controls */}
      <div className="browse-filters">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="form-input"
            placeholder="Search trials, syndromes, PMIDs, EEG, ICP, EVD, Na+..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search library"
          />
        </div>

        <div className="filter-pill-strip" role="group" aria-label="Filter by evidence type">
          {EVIDENCE_TYPES.map((et) => (
            <button
              key={et.id}
              type="button"
              className={`filter-chip ${selectedType === et.id ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedType(et.id);
                setActiveItem(null);
              }}
            >
              {et.label}
            </button>
          ))}
        </div>

        <div className="filter-pill-strip" role="group" aria-label="Filter by clinical topic">
          <button
            type="button"
            className={`filter-chip ${selectedTopic === 'all' ? 'is-active' : ''}`}
            onClick={() => {
              setSelectedTopic('all');
              setActiveItem(null);
            }}
          >
            All Topics ({allCards.length})
          </button>
          {TOPICS.map((t) => {
            const mastery = topicMastery[t.id];
            return (
              <button
                key={t.id}
                type="button"
                className={`filter-chip ${selectedTopic === t.id ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedTopic(t.id);
                  setActiveItem(null);
                }}
              >
                <span>{t.label}</span>
                {mastery === 'weak' && <span className="dot-weak" title="Marked Weak" />}
                {mastery === 'familiar' && <span className="dot-familiar" title="Marked Familiar" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Card Modal/Inline Detail */}
      {activeItem && (
        <div className="expanded-card-container">
          <div className="expanded-card-bar">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setActiveItem(null)}>
              ← Back to Filtered List ({filtered.length})
            </button>
          </div>
          {activeItem.kind === 'evidence' && (
            <EvidenceCard
              item={activeItem.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeItem.id)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              isCompleted={Boolean(completedCards[activeItem.id])}
              onToggleCompleted={onToggleCompleted}
              lastSuccessfulSearch={lastSuccessfulSearch}
            />
          )}
          {activeItem.kind === 'localization' && (
            <LocalizationCard
              item={activeItem.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeItem.id)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {activeItem.kind === 'pearl' && (
            <BedsidePearlCard
              item={activeItem.raw}
              sessionMode={sessionMode}
              isBookmarked={bookmarks.includes(activeItem.id)}
              onToggleBookmark={onToggleBookmark}
              topicMastery={topicMastery}
              onSetTopicMastery={onSetTopicMastery}
              onRecordAttempt={onRecordAttempt}
            />
          )}
        </div>
      )}

      {/* List */}
      {!activeItem && (
        <div className="browse-list">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No cards match the current topic and evidence type filters.</p>
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  setSelectedTopic('all');
                  setSelectedType('all');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filtered.map((card) => {
              const topic = TOPIC_MAP[card.topicId];
              const isSaved = bookmarks.includes(card.id);
              return (
                <div className="browse-row" key={card.id}>
                  <button
                    type="button"
                    className="browse-row-main"
                    onClick={() => setActiveItem(card)}
                  >
                    <div className="browse-row-tags">
                      <span className="pill pill-neutral">{card.evidenceType}</span>
                      {topic && <span className="pill pill-topic">{topic.label}</span>}
                    </div>
                    <h3 className="browse-row-title">{card.title}</h3>
                    <p className="browse-row-sub">{card.subtitle}</p>
                  </button>
                  <button
                    type="button"
                    className={`icon-btn ${isSaved ? 'is-active' : ''}`}
                    onClick={() => onToggleBookmark(card.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark card'}
                  >
                    <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
}
