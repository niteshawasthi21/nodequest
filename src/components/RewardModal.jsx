import './RewardModal.css';

export default function RewardModal({ ch, onClose }) {
  return (
    <div className="rw-overlay" onClick={onClose}>
      <div className="rw-box" onClick={e => e.stopPropagation()}>
        <div className="rw-confetti">
          {[...Array(16)].map((_,i) => <span key={i} className="conf" style={{'--i':i}} />)}
        </div>
        <div className="rw-top">
          <div className="rw-big-icon">{ch.icon}</div>
          <div className="rw-badge-icon">{ch.badge.icon}</div>
        </div>
        <h2 className="rw-title">Chapter Complete!</h2>
        <p  className="rw-name">{ch.title}</p>
        <div className="rw-xp">+{ch.xp} XP</div>
        <div className="rw-badge-row">
          <span className="rw-badge-pill">🏅 {ch.badge.name}</span>
        </div>
        <button className="rw-btn" onClick={onClose}>Keep Going →</button>
      </div>
    </div>
  );
}
