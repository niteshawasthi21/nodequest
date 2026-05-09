import { useEffect } from 'react';
import './Steps.css';

export default function StoryStep({ step, onUnlock }) {
  useEffect(() => { onUnlock(); }, [onUnlock]);
  return (
    <div className="step-story anim-up">
      <div className="story-char-row">
        <div className="story-avatar">{step.charIcon}</div>
        <div>
          <div className="story-cname">{step.char}</div>
          <div className="story-crole">Guide</div>
        </div>
        <div className="story-dot" />
      </div>
      <div className="story-bubble">
        <div className="story-title">{step.title}</div>
        <p className="story-text">{step.text}</p>
      </div>
    </div>
  );
}
