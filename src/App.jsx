import { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import HomeScreen   from './screens/HomeScreen';
import MapScreen    from './screens/MapScreen';
import LessonScreen from './screens/LessonScreen';
import ProfileScreen from './screens/ProfileScreen';
import RewardModal  from './components/RewardModal';
import './App.css';

export default function App() {
  const game = useGameState();
  const [screen,  setScreen]  = useState(game.state.heroName ? 'map' : 'home');
  const [chId,    setChId]    = useState(null);
  const [reward,  setReward]  = useState(null);   // chapter object

  const go = s => setScreen(s);

  const startChapter = id => { setChId(id); go('lesson'); };

  const handleComplete = ch => {
    game.completeChapter(ch.id);
    setReward(ch);
  };

  const closeReward = () => { setReward(null); go('map'); };

  return (
    <>
      {screen === 'home'    && <HomeScreen    game={game} onStart={() => go('map')} />}
      {screen === 'map'     && <MapScreen     game={game} onChapter={startChapter}  onProfile={() => go('profile')} />}
      {screen === 'lesson'  && chId &&
        <LessonScreen chapterId={chId} game={game} onBack={() => go('map')} onComplete={handleComplete} />}
      {screen === 'profile' && <ProfileScreen game={game} onBack={() => go('map')} />}
      {reward && <RewardModal ch={reward} onClose={closeReward} />}
    </>
  );
}
