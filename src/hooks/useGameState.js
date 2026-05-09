import { useState, useCallback } from 'react';
import { CHAPTERS } from '../data/chapters';

const INITIAL = {
  heroName: '', xp: 0,
  completedChapters: [], earnedBadges: [],
  totalCorrect: 0, totalAnswered: 0,
};

const XP_LEVELS  = [0, 200, 500, 1000, 1800, 3000, 4500, 6500, 9999];
const LVL_TITLES = ['','Newcomer','Apprentice','Developer','Engineer','Senior Dev','Architect','Principal','Node Master'];

function lvl(xp) {
  for (let i = XP_LEVELS.length - 1; i >= 1; i--)
    if (xp >= XP_LEVELS[i - 1]) return Math.min(i, 8);
  return 1;
}

export function useGameState() {
  const [state, rawSet] = useState(() => {
    try {
      const s = localStorage.getItem('nq5');
      if (s) return { ...INITIAL, ...JSON.parse(s) };
    } catch {}
    return { ...INITIAL };
  });

  const set = useCallback(fn => {
    rawSet(prev => {
      const next = typeof fn === 'function' ? fn(prev) : { ...prev, ...fn };
      try { localStorage.setItem('nq5', JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const level      = lvl(state.xp);
  const levelTitle = LVL_TITLES[level] ?? 'Legend';
  const floor      = XP_LEVELS[level - 1] ?? 0;
  const ceil       = XP_LEVELS[level]     ?? 9999;
  const xpPct      = Math.min(100, Math.round(((state.xp - floor) / Math.max(ceil - floor, 1)) * 100));
  const accuracy   = state.totalAnswered > 0
    ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;

  const initHero = useCallback(name =>
    set({ ...INITIAL, heroName: name.trim() }), [set]);

  const resetGame = useCallback(() => {
    set({ ...INITIAL });
    try { localStorage.removeItem('nq5'); } catch {}
  }, [set]);

  /* +10 XP per correct answer, track stats */
  const recordAnswer = useCallback(correct =>
    set(p => ({
      ...p,
      xp:            p.xp + (correct ? 10 : 0),
      totalCorrect:  p.totalCorrect  + (correct ? 1 : 0),
      totalAnswered: p.totalAnswered + 1,
    })), [set]);

  /* idempotent chapter completion — awards chapter XP + badge */
  const completeChapter = useCallback(chapterId => {
    const ch = CHAPTERS.find(c => c.id === chapterId);
    if (!ch) return;
    set(p => {
      if (p.completedChapters.includes(chapterId)) return p;
      return {
        ...p,
        xp:                p.xp + ch.xp,
        completedChapters: [...p.completedChapters, chapterId],
        earnedBadges:      p.earnedBadges.includes(ch.badge.id)
                             ? p.earnedBadges
                             : [...p.earnedBadges, ch.badge.id],
      };
    });
  }, [set]);

  return { state, level, levelTitle, xpPct, nextLevelXP: ceil, accuracy,
           initHero, resetGame, recordAnswer, completeChapter };
}
