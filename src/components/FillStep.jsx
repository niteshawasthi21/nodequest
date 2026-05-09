import { useState } from 'react';
import './Steps.css';

export default function FillStep({ step, onUnlock }) {
  const n = step.blanks.length;
  const [vals,    setVals]    = useState(() => Array(n).fill(''));
  const [results, setResults] = useState(null);   // null | bool[]
  const [solved,  setSolved]  = useState(false);

  const parts = step.template.split('___');

  const change = (i, v) => {
    const next = [...vals]; next[i] = v;
    setVals(next);
    setResults(null);
  };

  const check = () => {
    const res = vals.map((v, i) =>
      v.trim().toLowerCase() === step.blanks[i].toLowerCase()
    );
    setResults(res);
    if (res.every(Boolean)) { setSolved(true); onUnlock(); }
  };

  return (
    <div className="step-fill anim-up">
      <div className="pill pill-blue">FILL IN THE BLANKS</div>
      <h2 className="sh">{step.title}</h2>
      {step.hint && !solved && <p className="fill-tip">💡 {step.hint}</p>}

      <div className="fill-box">
        {parts.map((part, i) => (
          <span key={i}>
            <span className="fill-txt">{part}</span>
            {i < n && (
              <input
                className={`fill-in ${results ? (results[i] ? 'fi-ok' : 'fi-bad') : vals[i] ? 'fi-typing' : ''}`}
                value={vals[i]}
                onChange={e => change(i, e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !solved && check()}
                disabled={solved}
                placeholder={`blank ${i+1}`}
                style={{ width: `${Math.max(68, step.blanks[i].length * 11)}px` }}
                spellCheck={false}
                autoCapitalize="none"
              />
            )}
          </span>
        ))}
      </div>

      {results && !solved && (
        <div className="fill-errors anim-up">
          {results.map((ok, i) => !ok && (
            <p key={i} className="fill-err">
              Blank {i+1}: should be <strong>{step.blanks[i]}</strong>
            </p>
          ))}
        </div>
      )}

      {solved
        ? <div className="fill-ok anim-up">✓ All correct! Well done.</div>
        : <button className="fill-btn" onClick={check}>Check Answers</button>
      }
    </div>
  );
}
