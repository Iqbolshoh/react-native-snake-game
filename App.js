import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import MenuScreen from './src/screens/MenuScreen';
import ModesScreen from './src/screens/ModesScreen';
import GameScreen from './src/screens/GameScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import StatsScreen from './src/screens/StatsScreen';
import AboutScreen from './src/screens/AboutScreen';
import AchievementsScreen from './src/screens/AchievementsScreen';
import ShopScreen from './src/screens/ShopScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import TutorialOverlay from './src/components/TutorialOverlay';
import { getBest, getSettings } from './src/storage';
import { setHapticsEnabled } from './src/haptics';
import { setSoundEnabled } from './src/sound';

const TUTORIAL_KEY = '@snake:tutorialSeen';

export default function App() {
  const [screen, setScreen] = useState('menu'); // menu|modes|game|settings|stats|about|achievements|shop|leaderboard
  const [mode, setMode] = useState('classic');
  const [best, setBest] = useState(0);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    (async () => {
      const s = await getSettings();
      setHapticsEnabled(s.haptics);
      setSoundEnabled(s.sound);
      setBest(await getBest());
      const seen = await AsyncStorage.getItem(TUTORIAL_KEY);
      if (!seen) setShowTutorial(true);
    })();
  }, [screen]);

  const finishTutorial = async () => {
    await AsyncStorage.setItem(TUTORIAL_KEY, '1');
    setShowTutorial(false);
  };

  const startGame = (m) => {
    setMode(m);
    setScreen('game');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'menu':
        return <MenuScreen best={best} onNavigate={setScreen} />;
      case 'modes':
        return (
          <ModesScreen
            onBack={() => setScreen('menu')}
            onSelect={startGame}
          />
        );
      case 'game':
        return (
          <GameScreen
            mode={mode}
            onExit={() => setScreen('menu')}
          />
        );
      case 'settings':
        return <SettingsScreen onBack={() => setScreen('menu')} />;
      case 'stats':
        return <StatsScreen onBack={() => setScreen('menu')} />;
      case 'about':
        return <AboutScreen onBack={() => setScreen('menu')} />;
      case 'achievements':
        return <AchievementsScreen onBack={() => setScreen('menu')} />;
      case 'shop':
        return <ShopScreen onBack={() => setScreen('menu')} />;
      case 'leaderboard':
        return <LeaderboardScreen onBack={() => setScreen('menu')} />;
      default:
        return <MenuScreen best={best} onNavigate={setScreen} />;
    }
  };

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="light" />
        {renderScreen()}
        {showTutorial && screen === 'menu' && (
          <TutorialOverlay onDone={finishTutorial} />
        )}
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
