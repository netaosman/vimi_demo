import { useState, createContext, useContext } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import WeeklyPathScreen from './screens/WeeklyPathScreen';
import IntroSessionScreen from './screens/IntroSessionScreen';
import CalibrationScreen from './screens/CalibrationScreen';
import SummaryScreen from './screens/SummaryScreen';

export type Screen = 'welcome' | 'path' | 'intro' | 'calibration' | 'summary';

interface AppState {
  currentScreen: Screen;
  userName: string;
  grade: string;
  unlockedWeeklySteps: boolean;
  setUserName: (name: string) => void;
  setGrade: (grade: string) => void;
  setScreen: (screen: Screen) => void;
  unlockWeekly: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userName, setUserName] = useState('');
  const [grade, setGrade] = useState('');
  const [unlockedWeeklySteps, setUnlockedWeeklySteps] = useState(false);

  const value: AppState = {
    currentScreen,
    userName,
    grade,
    unlockedWeeklySteps,
    setUserName,
    setGrade,
    setScreen: setCurrentScreen,
    unlockWeekly: () => setUnlockedWeeklySteps(true),
  };

  return (
    <AppContext.Provider value={value}>
      <div className="min-h-screen bg-white flex justify-center">
        <div className="w-full max-w-md bg-white overflow-hidden flex flex-col relative">
          {currentScreen === 'welcome' && <WelcomeScreen />}
          {currentScreen === 'path' && <WeeklyPathScreen />}
          {currentScreen === 'intro' && <IntroSessionScreen />}
          {currentScreen === 'calibration' && <CalibrationScreen />}
          {currentScreen === 'summary' && <SummaryScreen />}
        </div>
      </div>
    </AppContext.Provider>
  );
}
