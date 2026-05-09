import { useState } from 'react';
import './HomeScreen.css';

export default function HomeScreen({ game, onStart }) {
  const has = !!game.state.heroName;
  const [name, setName] = useState('');
  const [mode, setMode] = useState(has ? 'resume' : 'new');

  const begin = () => {
    if (!name.trim()) return;
    game.initHero(name);
    onStart();
  };
  const resume = () => onStart();
  const fresh  = () => { game.resetGame(); setMode('new'); setName(''); };

  return (
    <div className="home">
      <div className="home-grid" />
      <div className="home-scan"  />

      <div className="home-inner">
        <div className="home-logo-wrap">
          <div className="home-logo">Node<span>Quest</span></div>
          <div className="home-tagline">Learn Node.js · Zero to Hero</div>
        </div>

        <div className="home-term">
          <div className="term-bar">
            <span className="tdot" style={{background:'#ff5f57'}} />
            <span className="tdot" style={{background:'#ffbd2e'}} />
            <span className="tdot" style={{background:'#28c840'}} />
            <span className="term-title">nodequest ~ bash</span>
          </div>
          <div className="term-body">
            {mode === 'resume' ? (
              <>
                <p className="tl"><span className="tg">✓</span> Hero: <b>{game.state.heroName}</b></p>
                <p className="tl"><span className="tg">✓</span> Level: <b>{game.level}</b> — {game.levelTitle}</p>
                <p className="tl"><span className="tg">✓</span> XP: <b>{game.state.xp}</b></p>
                <p className="tl"><span className="tg">✓</span> Chapters: <b>{game.state.completedChapters.length}/12</b></p>
                <p className="tl tblink">▶ Ready to continue?</p>
              </>
            ) : (
              <>
                <p className="tl td">// Starting new adventure...</p>
                <p className="tl"><span className="tg">$</span> Enter hero name:</p>
                <div className="term-inp-row">
                  <span className="tg">›</span>
                  <input
                    className="term-inp"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && begin()}
                    placeholder="YourName_"
                    maxLength={22}
                    autoFocus
                  />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="home-actions">
          {mode === 'resume' ? (
            <>
              <button className="home-btn-main" onClick={resume}>Continue Adventure →</button>
              <button className="home-btn-ghost" onClick={fresh}>Start New Game</button>
            </>
          ) : (
            <button className="home-btn-main" onClick={begin} disabled={!name.trim()}>
              Begin Adventure →
            </button>
          )}
        </div>

        <div className="home-stats">
          {[['12','Chapters'],['70+','Challenges'],['18','Badges'],['0→8','Levels']].map(([v,l]) => (
            <div key={l} className="hstat">
              <div className="hstat-v">{v}</div>
              <div className="hstat-l">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
