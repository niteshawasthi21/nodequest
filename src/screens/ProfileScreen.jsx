import { CHAPTERS } from '../data/chapters';
import './ProfileScreen.css';

const FAKE_LB = [
  { name:'Riya S.', xp:2840, level:6 },
  { name:'Aditya K.', xp:2210, level:5 },
  { name:'Sneha P.', xp:1980, level:5 },
  { name:'Vikram R.', xp:1650, level:4 },
  { name:'Priya M.', xp:1200, level:3 },
];

export default function ProfileScreen({ game, onBack }) {
  const { state, level, levelTitle, xpPct, nextLevelXP, accuracy } = game;
  const init = state.heroName.slice(0,2).toUpperCase();
  const allBadges = CHAPTERS.map(c => c.badge);

  const lb = [
    ...FAKE_LB,
    { name: state.heroName + ' ★', xp: state.xp, level, isMe: true }
  ].sort((a,b) => b.xp - a.xp);
  const myRank = lb.findIndex(e => e.isMe) + 1;

  return (
    <div className="prof-wrap">
      <div className="prof-bar">
        <button className="prof-back" onClick={onBack}>← Back</button>
        <span className="prof-bar-title">Profile</span>
        <span />
      </div>

      {/* hero card */}
      <div className="prof-hero">
        <div className="prof-av-wrap">
          <div className="prof-av">{init}</div>
          <svg className="prof-ring" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="22" fill="none" stroke="#1c1c1c" strokeWidth="3"/>
            <circle cx="26" cy="26" r="22" fill="none" stroke="var(--green)" strokeWidth="3"
              strokeDasharray={`${(xpPct/100)*138.2} 138.2`}
              strokeLinecap="round" transform="rotate(-90 26 26)"
              style={{filter:'drop-shadow(0 0 4px var(--green))'}}
            />
          </svg>
        </div>
        <div>
          <div className="prof-name">{state.heroName}</div>
          <div className="prof-title">{levelTitle}</div>
          <div className="prof-meta">Level {level} · Rank #{myRank}</div>
        </div>
      </div>

      {/* stats */}
      <div className="prof-stats">
        {[
          [state.xp.toLocaleString(), 'Total XP'],
          [state.completedChapters.length, 'Chapters'],
          [state.earnedBadges.length, 'Badges'],
          [accuracy+'%', 'Accuracy'],
        ].map(([v,l]) => (
          <div key={l} className="pstat">
            <div className="pstat-v">{v}</div>
            <div className="pstat-l">{l}</div>
          </div>
        ))}
      </div>

      {/* xp progress */}
      <div className="prof-xp">
        <div className="prof-xp-row">
          <span>Progress to Level {level+1}</span>
          <span className="prof-xp-pct">{xpPct}%</span>
        </div>
        <div className="xp-track"><div className="xp-fill" style={{width:`${xpPct}%`}}/></div>
        <div className="prof-xp-sub">{state.xp} / {nextLevelXP} XP</div>
      </div>

      {/* badges */}
      <div className="prof-section">
        <div className="prof-sh">Badges</div>
        <div className="badge-grid">
          {allBadges.map(b => {
            const earned = state.earnedBadges.includes(b.id);
            return (
              <div key={b.id} className={`badge-card ${earned?'badge-on':'badge-off'}`}>
                <div className="badge-ico-wrap">
                  <span className="badge-ico">{b.icon}</span>
                  {earned && <div className="badge-glow" />}
                </div>
                <div className="badge-name">{b.name}</div>
                <div className="badge-desc">{earned ? b.desc : '???'}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* leaderboard */}
      <div className="prof-section">
        <div className="prof-sh">Leaderboard</div>
        <div className="lb">
          {lb.map((e,i) => (
            <div key={e.name} className={`lb-row ${e.isMe?'lb-me':''}`}>
              <div className="lb-rank">
                {i===0?'🥇':i===1?'🥈':i===2?'🥉':`#${i+1}`}
              </div>
              <div className="lb-info">
                <div className="lb-name">{e.name}</div>
                <div className="lb-lv">Level {e.level}</div>
              </div>
              <div className="lb-xp">{e.xp.toLocaleString()} <span className="lb-xp-l">XP</span></div>
            </div>
          ))}
        </div>
      </div>
      <div style={{height:'2rem'}} />
    </div>
  );
}
