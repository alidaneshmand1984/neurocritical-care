import { useState, useEffect } from 'react';
import { Bookmark, GraduationCap, Eye, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { PearlVisual } from './PearlVisual';

export function BedsidePearlCard({
  item,
  sessionMode,
  isBookmarked,
  onToggleBookmark,
  topicMastery,
  onSetTopicMastery,
  onRecordAttempt,
}) {
  const [selectedOption, setSelectedOption] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(null);
  const [showTeach, setShowTeach] = useState(false);

  useEffect(() => {
    setSelectedOption('');
    setRevealed(false);
    setWasCorrect(null);
    setShowTeach(false);
  }, [item.id]);

  const mastery = topicMastery[item.topicId] || null;

  const handleReveal = () => {
    const picked = item.options.find((o) => o.id === selectedOption);
    const correct = Boolean(picked?.correct);
    setRevealed(true);
    setWasCorrect(correct);
    if (onRecordAttempt) {
      onRecordAttempt(item.id, 'pearl', correct);
    }
  };

  const handleRevealOnly = () => {
    setRevealed(true);
    setWasCorrect(null);
  };

  const handleReset = () => {
    setSelectedOption('');
    setRevealed(false);
    setWasCorrect(null);
  };

  return (
    <article className="brief-card pearl-card" id={`card-${item.id}`} aria-labelledby={`title-${item.id}`}>
      <div className="card-topline">
        <div className="card-kicker-group">
          <span className="card-index">03</span>
          <span className="card-kicker">Bedside Pearl</span>
          <span className="pill pill-pearl">{item.domain}</span>
          {item.knowledgeLabels.map((lbl) => (
            <span
              key={lbl}
              className={`pill ${
                lbl === 'Physiologic Reasoning'
                  ? 'pill-phys'
                  : lbl === 'Expert Practice'
                  ? 'pill-expert'
                  : 'pill-evidence'
              }`}
            >
              {lbl}
            </span>
          ))}
        </div>
        <div className="card-actions-inline">
          <button
            type="button"
            className={`icon-btn ${isBookmarked ? 'is-active' : ''}`}
            onClick={() => onToggleBookmark(item.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark bedside pearl'}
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
        <div className="sublabel">ICU Scenario</div>
        <p>{item.scenario}</p>
      </div>

      {item.visualType && item.visualType !== 'none' && (
        <PearlVisual visualType={item.visualType} revealed={revealed} />
      )}

      {/* Interactive Next-Step Prompt */}
      <div className="prediction-panel">
        <div className="sublabel">{item.prompt}</div>
        <div className="choice-stack" role="radiogroup" aria-label="Bedside decision">
          {item.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = revealed && opt.correct;
            const isWrongPick = revealed && isSelected && !opt.correct;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={revealed}
                className={`choice-row-btn ${isSelected ? 'is-selected' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrongPick ? 'is-wrong' : ''}`}
                onClick={() => setSelectedOption(opt.id)}
                data-testid={`pearl-opt-${opt.id}`}
              >
                <span className="choice-letter mono">{opt.id.toUpperCase()}</span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {!revealed ? (
          <div className="reveal-cta-row">
            <button
              type="button"
              className="btn-primary"
              disabled={!selectedOption}
              onClick={handleReveal}
              data-testid={`pearl-reveal-btn-${item.id}`}
            >
              <Eye size={16} />
              <span>Check Decision &amp; Reveal Physiology</span>
            </button>
            <button type="button" className="btn-ghost" onClick={handleRevealOnly}>
              Reveal directly
            </button>
          </div>
        ) : (
          <div className="reveal-cta-row">
            <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>Retry Question</span>
            </button>
          </div>
        )}
      </div>

      {/* Revealed Physiology + Common Pitfall + When Advice Changes */}
      {revealed && (
        <div className="reveal-box" data-testid={`pearl-solution-${item.id}`}>
          {wasCorrect !== null && (
            <div className={`score-banner ${wasCorrect ? 'score-pass' : 'score-miss'}`}>
              {wasCorrect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              <span>
                {wasCorrect
                  ? 'Spot-on bedside call — spaced repetition interval updated.'
                  : 'Missed — added to your Spaced Repetition Review Queue to revisit.'}
              </span>
            </div>
          )}

          <div className="pearl-sections">
            <div className="pearl-section">
              <div className="pearl-section-head">
                <span className="sublabel-strong">The Physiology</span>
                <span className="pill pill-phys">Physiologic Reasoning</span>
              </div>
              <p>{item.physiology}</p>
            </div>

            <div className="pearl-section pearl-pitfall">
              <div className="pearl-section-head">
                <span className="sublabel-strong">Common Bedside Pitfall</span>
                <span className="pill pill-expert">Expert Practice</span>
              </div>
              <p>{item.commonPitfall}</p>
            </div>

            {sessionMode === '10min' ? (
              <div className="pearl-section pearl-exception">
                <div className="pearl-section-head">
                  <span className="sublabel-strong">When This Advice Changes</span>
                  <span className="pill pill-neutral">Context Modifier</span>
                </div>
                <p>{item.whenItChanges}</p>
              </div>
            ) : (
              <div className="pearl-section pearl-exception">
                <div className="pearl-section-head">
                  <span className="sublabel-strong">When This Advice Changes</span>
                </div>
                <p>{item.whenItChanges}</p>
              </div>
            )}
          </div>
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

          <div className="mastery-group" role="group" aria-label="General ICU topic mastery">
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
