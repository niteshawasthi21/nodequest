import { CHAPTERS } from '../data/chapters';
import './MapScreen.css';

export default function MapScreen({ game, onChapter, onProfile }) {
  const { state, level, levelTitle, xpPct, nextLevelXP } = game;

  return (
    <div className="map-wrap">
      {/* ── sticky header ── */}
      <div className="map-head">
        <div>
          <div className="map-name">{state.heroName}</div>
          <div className="map-sub">{levelTitle}</div>
        </div>
        <button className="map-av-btn" onClick={onProfile} aria-label="Profile">
          <div className="map-av">{state.heroName.slice(0,2).toUpperCase()}</div>
        </button>
      </div>

      {/* ── XP card ── */}
      <div className="map-xp-card">
        <div className="map-xp-row">
          <span className="map-lv">LVL {level}</span>
          <span className="map-xp-num">{state.xp.toLocaleString()} XP</span>
          <span className="map-xp-ceil">/ {nextLevelXP}</span>
        </div>
        <div className="xp-track">
          <div className="xp-fill" style={{width:`${xpPct}%`}} />
        </div>
        <div className="map-xp-sub">
          {state.completedChapters.length} / {CHAPTERS.length} chapters · {xpPct}% to next level
        </div>
      </div>

      {/* ── chapter list ── */}
      <div className="map-list-hd">
        <span>⚔️ World Map</span>
        <span className="map-list-hint">tap to begin</span>
      </div>

      <div className="map-list">
        {CHAPTERS.map((ch, i) => {
          const done      = state.completedChapters.includes(ch.id);
          const locked    = i > 0 && !state.completedChapters.includes(CHAPTERS[i-1].id);
          const available = !locked && !done;
          return (
            <ChCard key={ch.id} ch={ch} idx={i}
              done={done} locked={locked} available={available}
              onClick={() => !locked && onChapter(ch.id)}
            />
          );
        })}
      </div>
      <div style={{height:'2rem'}} />
    </div>
  );
}

function ChCard({ ch, idx, done, locked, available, onClick }) {
  return (
    <div
      className={`ch-card ${done?'ch-done':''} ${locked?'ch-locked':''} ${available?'ch-avail':''}`}
      style={{'--cc': ch.color}}
      onClick={onClick}
    >
      {available && <div className="ch-glow" />}
      <div className="ch-l">
        <span className="ch-num">{String(idx+1).padStart(2,'0')}</span>
        <div className="ch-ic-wrap">
          <span className="ch-ic">{ch.icon}</span>
          {done && <div className="ch-ring" />}
        </div>
        <div className="ch-info">
          <div className="ch-title">{ch.title}</div>
          <div className="ch-sub">{ch.subtitle}</div>
        </div>
      </div>
      <div className="ch-r">
        {done    && <div className="ch-tick">✓</div>}
        {locked  && <div className="ch-lock">🔒</div>}
        {available && (
          <div className="ch-xp-wrap">
            <div className="ch-xp-val">+{ch.xp}</div>
            <div className="ch-xp-lbl">XP</div>
          </div>
        )}
      </div>
    </div>
  );
}
