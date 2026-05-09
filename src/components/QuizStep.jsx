import { useState } from 'react';
import './Steps.css';

export default function QuizStep({ step, onUnlock, onAnswer }) {
  const [chosen, setChosen] = useState(null);   // index picked
  const [done,   setDone]   = useState(false);  // locked after pick

  const pick = i => {
    if (done) return;
    const correct = i === step.ans;
    setChosen(i);
    setDone(true);
    onAnswer(correct);   // record XP + stat
    onUnlock();          // enable Continue button
  };

  const cls = i => {
    if (!done)            return 'qopt';
    if (i === step.ans)   return 'qopt qopt-correct';
    if (i === chosen)     return 'qopt qopt-wrong';
    return 'qopt qopt-dim';
  };

  return (
    <div className="step-quiz anim-up">
      <div className="pill pill-yellow">QUIZ</div>
      <h2 className="sh">{step.q}</h2>

      <div className="quiz-opts">
        {step.opts.map((txt, i) => (
          <button key={i} className={cls(i)} onClick={() => pick(i)} disabled={done}>
            <span className="ql">{String.fromCharCode(65 + i)}</span>
            <span className="qt">{txt}</span>
            {done && i === step.ans && <span className="qi qi-ok">✓</span>}
            {done && i === chosen && i !== step.ans && <span className="qi qi-x">✗</span>}
          </button>
        ))}
      </div>

      {done && (
        <div className={`qfb ${chosen === step.ans ? 'qfb-ok' : 'qfb-bad'} anim-up`}>
          <span className="qfb-ico">{chosen === step.ans ? '⚡' : '💡'}</span>
          <div>
            <div className="qfb-title">
              {chosen === step.ans ? `Correct! +${step.xp || 10} XP` : 'Not quite!'}
            </div>
            <div className="qfb-body">{step.explain}</div>
          </div>
        </div>
      )}
    </div>
  );
}
