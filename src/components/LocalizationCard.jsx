import { useState, useEffect } from 'react';
import { Bookmark, GraduationCap, Eye, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { AnatomyDiagram } from './AnatomyDiagram';

export function LocalizationCard({
  item,
  sessionMode,
  isBookmarked,
  onToggleBookmark,
  topicMastery,
  onSetTopicMastery,
  onRecordAttempt,
}) {
  const [selectedSide, setSelectedSide] = useState('');
  const [selectedStructure, setSelectedStructure] = useState('');
  const [selectedTerritory, setSelectedTerritory] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [scoreSummary, setScoreSummary] = useState(null);
  const [showTeach, setShowTeach] = useState(false);

  // Reset local interactive state when switching to a different case
  useEffect(() => {
    setSelectedSide('');
    setSelectedStructure('');
    setSelectedTerritory('');
    setRevealed(false);
    setScoreSummary(null);
    setShowTeach(false);
  }, [item.id]);

  const mastery = topicMastery[item.topicId] || null;
  const allSelected = Boolean(selectedSide && selectedStructure && selectedTerritory);

  const handleRevealCheck = () => {
    const sideOk = selectedSide === item.answer.side;
    const structOk = selectedStructure === item.answer.structure;
    const terrOk = selectedTerritory === item.answer.territory;
    const correctCount = [sideOk, structOk, terrOk].filter(Boolean).length;
    const isPerfect = correctCount === 3;

    setRevealed(true);
    setScoreSummary({ sideOk, structOk, terrOk, correctCount, isPerfect });
    if (onRecordAttempt) {
      onRecordAttempt(item.id, 'localization', isPerfect);
    }
  };

  const handleRevealOnly = () => {
    setRevealed(true);
    setScoreSummary(null);
  };

  const handleReset = () => {
    setSelectedSide('');
    setSelectedStructure('');
    setSelectedTerritory('');
    setRevealed(false);
    setScoreSummary(null);
  };

  return (
    <article className="brief-card localization-card" id={`card-${item.id}`} aria-labelledby={`title-${item.id}`}>
      <div className="card-topline">
        <div className="card-kicker-group">
          <span className="card-index">02</span>
          <span className="card-kicker">Localize Before You Reveal</span>
          <span className="pill pill-anatomy">{item.domain}</span>
          <span className="pill pill-neutral">Fictional Case</span>
        </div>
        <div className="card-actions-inline">
          <button
            type="button"
            className={`icon-btn ${isBookmarked ? 'is-active' : ''}`}
            onClick={() => onToggleBookmark(item.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark localization case'}
            aria-pressed={isBookmarked}
            data-testid={`bookmark-${item.id}`}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      <h2 className="card-headline" id={`title-${item.id}`}>
        {item.title}
      </h2>

      <div className="vignette-box">
        <div className="sublabel">Neurologic Examination</div>
        <p>{item.vignette}</p>
      </div>

      {/* Interactive Anatomical Reference / Solution Diagram */}
      <AnatomyDiagram
        diagramId={item.diagramId}
        revealed={revealed}
        attribution={item.diagramAttribution}
      />

      {/* Prediction Form BEFORE reveal */}
      <div className="prediction-panel">
        <div className="prediction-step">
          <div className="sublabel">1. Predict Lesion Side</div>
          <div className="chip-row" role="radiogroup" aria-label="Lesion side">
            {item.promptQuestions.sideOptions.map((opt) => {
              const isSelected = selectedSide === opt;
              const isAnswer = revealed && opt === item.answer.side;
              const isWrongPick = revealed && isSelected && !isAnswer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  className={`choice-chip ${isSelected ? 'is-selected' : ''} ${isAnswer ? 'is-correct' : ''} ${isWrongPick ? 'is-wrong' : ''}`}
                  onClick={() => setSelectedSide(opt)}
                  data-testid={`loc-side-${opt.toLowerCase()}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="prediction-step">
          <div className="sublabel">2. Predict Anatomic Structure</div>
          <div className="choice-stack" role="radiogroup" aria-label="Anatomic structure">
            {item.promptQuestions.structureOptions.map((opt, idx) => {
              const isSelected = selectedStructure === opt;
              const isAnswer = revealed && opt === item.answer.structure;
              const isWrongPick = revealed && isSelected && !isAnswer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  className={`choice-row-btn ${isSelected ? 'is-selected' : ''} ${isAnswer ? 'is-correct' : ''} ${isWrongPick ? 'is-wrong' : ''}`}
                  onClick={() => setSelectedStructure(opt)}
                  data-testid={`loc-struct-${idx}`}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="prediction-step">
          <div className="sublabel">3. Predict Vascular Territory</div>
          <div className="choice-stack" role="radiogroup" aria-label="Vascular territory">
            {item.promptQuestions.territoryOptions.map((opt, idx) => {
              const isSelected = selectedTerritory === opt;
              const isAnswer = revealed && opt === item.answer.territory;
              const isWrongPick = revealed && isSelected && !isAnswer;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  className={`choice-row-btn ${isSelected ? 'is-selected' : ''} ${isAnswer ? 'is-correct' : ''} ${isWrongPick ? 'is-wrong' : ''}`}
                  onClick={() => setSelectedTerritory(opt)}
                  data-testid={`loc-terr-${idx}`}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {!revealed ? (
          <div className="reveal-cta-row">
            <button
              type="button"
              className="btn-primary"
              disabled={!allSelected}
              onClick={handleRevealCheck}
              data-testid={`loc-reveal-btn-${item.id}`}
            >
              <Eye size={16} />
              <span>Commit Prediction &amp; Reveal Answer</span>
            </button>
            <button type="button" className="btn-ghost" onClick={handleRevealOnly}>
              Reveal without scoring
            </button>
          </div>
        ) : (
          <div className="reveal-cta-row">
            <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>Try Localization Again</span>
            </button>
          </div>
        )}
      </div>

      {/* Revealed Answer & Distinguishing Finding */}
      {revealed && (
        <div className="reveal-box" data-testid={`loc-solution-${item.id}`}>
          {scoreSummary && (
            <div className={`score-banner ${scoreSummary.isPerfect ? 'score-pass' : 'score-miss'}`}>
              {scoreSummary.isPerfect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              <span>
                {scoreSummary.isPerfect
                  ? 'Exact localization (3/3) — spaced repetition interval extended.'
                  : `Matched ${scoreSummary.correctCount}/3 components — added to your Spaced Repetition Review Queue.`}
              </span>
            </div>
          )}

          <div className="answer-summary-grid">
            <div>
              <div className="sublabel">Lesion Side</div>
              <div className="answer-value">{item.answer.side}</div>
            </div>
            <div>
              <div className="sublabel">Anatomic Structure</div>
              <div className="answer-value">{item.answer.structure}</div>
            </div>
            <div>
              <div className="sublabel">Vascular Territory</div>
              <div className="answer-value">{item.answer.territory}</div>
            </div>
          </div>

          <div className="distinguishing-box">
            <div className="sublabel-strong">
              Key Distinguishing Finding vs. Closest Alternative ({item.closestAlternative})
            </div>
            <p>{item.distinguishingFinding}</p>
          </div>

          {sessionMode === '10min' && (
            <div className="tracts-box">
              <div className="sublabel">Tract-by-Tract Correlation</div>
              <ul className="clinical-list">
                {item.keyTracts.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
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

          <div className="mastery-group" role="group" aria-label="Neuroanatomy topic mastery">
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
