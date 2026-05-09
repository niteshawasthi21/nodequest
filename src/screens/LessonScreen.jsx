import { useState, useEffect, useRef } from 'react';
import { CHAPTERS } from '../data/chapters';
import StoryStep     from '../components/StoryStep';
import ConceptStep   from '../components/ConceptStep';
import CodeStep      from '../components/CodeStep';
import QuizStep      from '../components/QuizStep';
import ChallengeStep from '../components/ChallengeStep';
import FillStep      from '../components/FillStep';
import MatchStep     from '../components/MatchStep';
import OrderStep     from '../components/OrderStep';
import './LessonScreen.css';

/* Steps that unlock Continue immediately (no interaction required) */
const AUTO = new Set(['story','concept','code']);

const TYPE_COLOR = {
  story:'#00ff88', concept:'#00d4ff', code:'#bf5fff',
  quiz:'#ffd700',  challenge:'#ff6b35', fill:'#00d4ff',
  match:'#bf5fff', order:'#ff6b35',
};
const TYPE_LABEL = {
  story:'STORY', concept:'CONCEPT', code:'CODE',
  quiz:'QUIZ',   challenge:'CHALLENGE', fill:'FILL',
  match:'MATCH', order:'ORDER',
};

export default function LessonScreen({ chapterId, game, onBack, onComplete }) {
  const ch = CHAPTERS.find(c => c.id === chapterId);

  const [idx,        setIdx]        = useState(0);
  const [canContinue, setContinue]  = useState(false);
  const [entering,   setEntering]   = useState(true);
  const bodyRef = useRef(null);

  const step   = ch.steps[idx];
  const isLast = idx === ch.steps.length - 1;
  const pct    = Math.round(((idx) / ch.steps.length) * 100);

  /* Each time idx changes: reset continue flag, scroll top, trigger enter anim */
  useEffect(() => {
    setContinue(AUTO.has(step.type));
    setEntering(true);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [idx, step.type]);

  /* Called by interactive steps once solved */
  const unlock = () => setContinue(true);

  const advance = () => {
    if (!canContinue) return;
    setEntering(false);                      // play exit
    setTimeout(() => {
      if (isLast) onComplete(ch);
      else        setIdx(i => i + 1);
    }, 200);
  };

  const renderStep = () => {
    /* key forces unmount/remount so child state resets on every new step */
    const key   = `${chapterId}__${idx}`;
    const props = { key, step, onUnlock: unlock };
    switch (step.type) {
      case 'story':     return <StoryStep     {...props} />;
      case 'concept':   return <ConceptStep   {...props} />;
      case 'code':      return <CodeStep      {...props} />;
      case 'quiz':      return <QuizStep      {...props} onAnswer={game.recordAnswer} />;
      case 'challenge': return <ChallengeStep {...props} />;
      case 'fill':      return <FillStep      {...props} />;
      case 'match':     return <MatchStep     {...props} />;
      case 'order':     return <OrderStep     {...props} />;
      default:          return null;
    }
  };

  const color = TYPE_COLOR[step.type] || '#888';
  const label = TYPE_LABEL[step.type] || step.type.toUpperCase();

  const HINT = {
    quiz:'Choose an answer above',
    challenge:'Pass the code challenge',
    fill:'Fill all blanks correctly',
    match:'Match all pairs',
    order:'Arrange in correct order',
  };

  return (
    <div className="ls-screen">

      {/* ── TOP BAR ── */}
      <div className="ls-bar">
        <button className="ls-back" onClick={onBack} aria-label="Back">←</button>
        <div className="ls-prog-wrap">
          <div className="xp-track" style={{flex:1}}>
            <div className="xp-fill" style={{width:`${pct}%`}} />
          </div>
        </div>
        <span className="ls-count">{idx+1}<span className="ls-count-of">/{ch.steps.length}</span></span>
      </div>

      {/* ── CHAPTER STRIP ── */}
      <div className="ls-strip">
        <span className="ls-strip-icon">{ch.icon}</span>
        <span className="ls-strip-name">{ch.title}</span>
        <span className="ls-type-tag" style={{color, background:`${color}18`, border:`1px solid ${color}30`}}>
          {label}
        </span>
      </div>

      {/* ── SCROLLABLE BODY ── */}
      <div
        ref={bodyRef}
        className={`ls-body ${entering ? 'ls-enter' : 'ls-exit'}`}
      >
        {renderStep()}
        <div style={{height:'1.5rem'}} />
      </div>

      {/* ── FOOTER ── */}
      <div className="ls-footer">
        {!canContinue && HINT[step.type] && (
          <p className="ls-hint">{HINT[step.type]}</p>
        )}
        <button
          className={`ls-btn ${canContinue ? 'ls-btn-on' : 'ls-btn-off'}`}
          onClick={advance}
          disabled={!canContinue}
        >
          {canContinue
            ? (isLast ? '🏆  Complete Chapter' : 'Continue  →')
            : '· · ·'}
        </button>
      </div>
    </div>
  );
}
