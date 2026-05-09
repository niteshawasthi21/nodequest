import { useState } from 'react';
import './Steps.css';

export default function ChallengeStep({ step, onUnlock }) {
  const [code,     setCode]     = useState(step.starter);
  const [status,   setStatus]   = useState('idle');  // idle | pass | fail
  const [tries,    setTries]    = useState(0);

  const run = () => {
    const pass = step.check(code);
    const t = tries + 1;
    setTries(t);
    setStatus(pass ? 'pass' : 'fail');
    if (pass) onUnlock();
  };

  return (
    <div className="step-challenge anim-up">
      <div className="pill pill-orange">⚔️ CODE CHALLENGE</div>
      <p className="ch-task">{step.task}</p>

      <div className="code-wrap" style={{marginBottom:'10px'}}>
        <div className="code-hdr">
          <span className="dot" style={{background:'#ff5f57'}}/>
          <span className="dot" style={{background:'#ffbd2e'}}/>
          <span className="dot" style={{background:'#28c840'}}/>
          <span className="code-fname">solution.js</span>
          {status === 'pass' && <span className="ch-passed-tag">✓ Passed</span>}
        </div>
        <textarea
          className="ch-editor"
          value={code}
          onChange={e => { if (status !== 'pass') { setCode(e.target.value); setStatus('idle'); } }}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          readOnly={status === 'pass'}
        />
      </div>

      {status !== 'pass' && (
        <button className="ch-run" onClick={run}>▶ Run &amp; Check</button>
      )}

      {tries > 1 && status === 'fail' && (
        <div className="ch-hint anim-up">
          💡 <strong>Hint:</strong> <code>{step.hint}</code>
        </div>
      )}

      {status === 'pass' && (
        <div className="ch-result ch-pass anim-up">
          <span>🎯</span>
          <div><div className="cr-t">Challenge Passed! +25 XP</div><div className="cr-s">Clean code. Keep going!</div></div>
        </div>
      )}
      {status === 'fail' && (
        <div className="ch-result ch-fail anim-up">
          <span>🔧</span>
          <div><div className="cr-t">Not quite</div><div className="cr-s">{tries === 1 ? 'Try again!' : 'Check the hint above.'}</div></div>
        </div>
      )}
    </div>
  );
}
