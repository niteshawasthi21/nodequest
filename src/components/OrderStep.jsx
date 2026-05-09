import { useState, useMemo } from 'react';
import './Steps.css';

export default function OrderStep({ step, onUnlock }) {
  /* shuffled array of original indices */
  const init = useMemo(() => {
    const a = step.items.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [order,   setOrder]   = useState(init);
  const [sel,     setSel]     = useState(null);   // tap-to-swap index
  const [dragSrc, setDragSrc] = useState(null);
  const [dragOvr, setDragOvr] = useState(null);
  const [status,  setStatus]  = useState('idle'); // idle | pass | fail

  /* ── drag ── */
  const onDS  = (e, i) => { setDragSrc(i); e.dataTransfer.effectAllowed = 'move'; };
  const onDO  = (e, i) => { e.preventDefault(); setDragOvr(i); };
  const onDE  = ()     => { setDragSrc(null); setDragOvr(null); };
  const onDrp = (e, i) => {
    e.preventDefault();
    if (dragSrc !== null && dragSrc !== i) {
      const a = [...order]; const [m] = a.splice(dragSrc, 1); a.splice(i, 0, m);
      setOrder(a); setStatus('idle');
    }
    onDE();
  };

  /* ── tap to swap ── */
  const tap = i => {
    if (sel === null) { setSel(i); return; }
    if (sel !== i) {
      const a = [...order]; [a[sel], a[i]] = [a[i], a[sel]];
      setOrder(a); setStatus('idle');
    }
    setSel(null);
  };

  /* ── check ── */
  const check = () => {
    /* step.correct is an array of original indices in the correct order */
    const ok = step.correct.every((origIdx, pos) => order[pos] === origIdx);
    setStatus(ok ? 'pass' : 'fail');
    if (ok) onUnlock();
  };

  const shuffle = () => {
    const a = [...order];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a); setStatus('idle'); setSel(null);
  };

  return (
    <div className="step-order anim-up">
      <div className="pill pill-orange">ARRANGE IN ORDER</div>
      <h2 className="sh">{step.title}</h2>
      <p className="order-desc">{step.question}</p>
      <p className="order-tip">Drag to reorder · tap two items to swap</p>

      <div className="order-list">
        {order.map((origIdx, pos) => (
          <div
            key={origIdx}
            className={[
              'oi',
              dragSrc === pos ? 'oi-drag' : '',
              dragOvr === pos ? 'oi-over' : '',
              sel     === pos ? 'oi-sel'  : '',
              status  === 'pass' ? 'oi-pass' : '',
            ].filter(Boolean).join(' ')}
            draggable
            onDragStart={e => onDS(e, pos)}
            onDragOver={e  => onDO(e, pos)}
            onDrop={e      => onDrp(e, pos)}
            onDragEnd={onDE}
            onClick={() => tap(pos)}
          >
            <span className="oi-num">{pos + 1}</span>
            <span className="oi-txt">{step.items[origIdx]}</span>
            <span className="oi-grip">⠿</span>
          </div>
        ))}
      </div>

      {status === 'fail' && <div className="order-fail anim-up">Not the right order — try again!</div>}

      {status === 'pass'
        ? <div className="order-pass anim-up">🎯 Perfect order!</div>
        : (
          <div className="order-btns">
            <button className="order-check" onClick={check}>Check Order</button>
            <button className="order-shuf"  onClick={shuffle}>↺</button>
          </div>
        )
      }
    </div>
  );
}
