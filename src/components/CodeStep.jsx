import { useEffect, useState } from 'react';
import './Steps.css';

function hi(code) {
  return code
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(\/\/[^\n]*)/g, '<span class="c-cmt">$1</span>')
    .replace(/\b(const|let|var|function|return|if|else|new|require|import|export|default|async|await|class|from|true|false|null|undefined|throw|try|catch|this|of|in|for|while|typeof)\b/g,'<span class="c-kw">$1</span>')
    .replace(/('(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")/g,'<span class="c-str">$1</span>')
    .replace(/\b(\d+)\b/g,'<span class="c-num">$1</span>');
}

export default function CodeStep({ step, onUnlock }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => { onUnlock(); }, [onUnlock]);

  const copy = () => {
    navigator.clipboard?.writeText(step.code).catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="step-code anim-up">
      <h2 className="sh">{step.title}</h2>
      {step.explanation && (
        <p className="code-expl">{step.explanation}</p>
      )}
      <div className="code-wrap">
        <div className="code-hdr">
          <span className="dot" style={{background:'#ff5f57'}}/>
          <span className="dot" style={{background:'#ffbd2e'}}/>
          <span className="dot" style={{background:'#28c840'}}/>
          <span className="code-fname">example.js</span>
          <button className="code-copy" onClick={copy}>{copied ? '✓ copied' : 'copy'}</button>
        </div>
        <div className="code-body" dangerouslySetInnerHTML={{__html: hi(step.code)}} />
      </div>
    </div>
  );
}
