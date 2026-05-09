import { useEffect } from 'react';
import './Steps.css';

export default function ConceptStep({ step, onUnlock }) {
  useEffect(() => { onUnlock(); }, [onUnlock]);
  return (
    <div className="step-concept anim-up">
      <h2 className="sh">{step.title}</h2>
      <div className="concept-grid">
        {step.points.map((p, i) => (
          <div key={i} className="concept-card" style={{animationDelay:`${i*.08}s`}}>
            <div className="concept-icon">{p.icon}</div>
            <div className="concept-title">{p.title}</div>
            <div className="concept-desc">{p.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
