import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import IntroScreen from './components/IntroScreen';
import MainPage from './components/MainPage';
import SubPage from './components/SubPage';
import ProfilePage from './components/ProfilePage';
import BgmPlayer from './components/BgmPlayer';
import { Character } from './data';

export default function App() {
  const [view, setView] = useState<'intro' | 'main' | 'sub' | 'profile'>('intro');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [bgmStarted, setBgmStarted] = useState(false);

  const handleIntroComplete = () => {
    setBgmStarted(true);
    setView('main');
  };

  const handleNavigateProfile = (character: Character) => {
    setSelectedCharacter(character);
    setView('profile');
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {view === 'intro' && (
          <IntroScreen key="intro" onComplete={handleIntroComplete} />
        )}
        {view === 'main' && (
          <MainPage key="main" onNavigate={(page) => setView(page as 'sub')} />
        )}
        {view === 'sub' && (
          <SubPage key="sub" onBack={() => setView('main')} onSelectCharacter={handleNavigateProfile} />
        )}
        {view === 'profile' && selectedCharacter && (
          <ProfilePage key="profile" character={selectedCharacter} onBack={() => setView('sub')} />
        )}
      </AnimatePresence>
      <BgmPlayer 
        isVisible={view === 'sub' || view === 'profile'} 
        shouldPlay={view === 'sub' || view === 'profile'} 
      />
    </>
  );
}
