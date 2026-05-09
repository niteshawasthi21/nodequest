import { useState, useMemo } from 'react';
import './Steps.css';

export default function MatchStep({ step, onUnlock }) {
  const pairs = step.pairs;
  const total = pairs.length;

  /* Shuffle right-column indices once */
  const rightOrder = useMemo(() => {
    const a = pairs.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* matched: Map of leftIdx → rightIdx (correct pairs only) */
  const [matched,  setMatched]  = useState({});
  const [selL,     setSelL]     = useState(null);   // selected left index
  const [selR,     setSelR]     = useState(null);   // selected right index (real)
  const [shake,    setShake]    = useState(null);   // 'L{l}R{r}' for wrong anim

  const matchedRights = Object.values(matched);
  const done = Object.keys(matched).length === total;

  const tryMatch = (li, ri) => {
    /* Correct if right index (real) equals left index in the original pairs array */
    if (ri === li) {
      const next = { ...matched, [li]: ri };
      setMatched(next);
      setSelL(null); setSelR(null);
      if (Object.keys(next).length === total) onUnlock();
    } else {
      const key = `L${li}R${ri}`;
      setShake(key);
      setTimeout(() => { setShake(null); setSelL(null); setSelR(null); }, 600);
    }
  };

  const tapLeft = li => {
    if (matched[li] !== undefined) return;          // already matched
    if (selL === li) { setSelL(null); return; }     // deselect
    const nextSelL = li;
    if (selR !== null) { tryMatch(nextSelL, selR); return; }
    setSelL(li);
  };

  const tapRight = ri => {
    if (matchedRights.includes(ri)) return;         // already matched
    if (selR === ri) { setSelR(null); return; }     // deselect
    if (selL !== null) { tryMatch(selL, ri); return; }
    setSelR(ri);
  };

  const clsL = li => {
    if (matched[li] !== undefined)             return 'mi mi-done';
    if (shake && shake.startsWith(`L${li}`))   return 'mi mi-shake';
    if (selL === li)                           return 'mi mi-sel';
    return 'mi';
  };

  const clsR = ri => {
    if (matchedRights.includes(ri))            return 'mi mi-done';
    if (shake && shake.endsWith(`R${ri}`))     return 'mi mi-shake';
    if (selR === ri)                           return 'mi mi-sel';
    return 'mi';
  };

  const matchedCount = Object.keys(matched).length;

  return (
    <div className="step-match anim-up">
      <div className="pill pill-purple">MATCH THE PAIRS</div>
      <h2 className="sh">{step.title}</h2>
      <p className="match-desc">{step.question}</p>
      <p className="match-tip">Tap a left item, then tap its match on the right</p>

      <div className="match-pips">
        {Array.from({length: total}).map((_, i) => (
          <div key={i} className={`mpip ${i < matchedCount ? 'mpip-on' : ''}`} />
        ))}
        <span className="match-score">{matchedCount}/{total}</span>
      </div>

      <div className="match-cols">
        <div className="match-col">
          {pairs.map((p, li) => (
            <button key={li} className={clsL(li)} onClick={() => tapLeft(li)}>
              <span className="mi-txt">{p.left}</span>
              {matched[li] !== undefined && <span className="mi-ck">✓</span>}
            </button>
          ))}
        </div>
        <div className="match-col">
          {rightOrder.map((ri, di) => (
            <button key={di} className={clsR(ri)} onClick={() => tapRight(ri)}>
              <span className="mi-txt">{pairs[ri].right}</span>
              {matchedRights.includes(ri) && <span className="mi-ck">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {done && <div className="match-done anim-up">🎯 All matched! Perfect!</div>}
    </div>
  );
}
