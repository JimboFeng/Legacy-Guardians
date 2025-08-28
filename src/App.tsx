import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import PlayerSetupScreen from './components/PlayerSetupScreen';
import ProfileSetupScreen from './components/ProfileSetupScreen';
import AssetRevealScreen from './components/AssetRevealScreen';
import Dashboard from './components/Dashboard';
import RentalMarketChallenge from './components/RentalMarketChallenge';
import ConsequenceScreen from './components/ConsequenceScreen';
import Challenge1Event2 from './components/Challenge1Event2';
import ConsequenceScreen2 from './components/ConsequenceScreen2';

type AppState = 'welcome' | 'login' | 'setup' | 'profile' | 'assets' | 'dashboard' | 'rental-market' | 'consequence' | 'challenge1-event2' | 'consequence2';

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('welcome');
  const [selectedChoice, setSelectedChoice] = useState<string>('');

  const handleChallengeComplete = (choice: string) => {
    setSelectedChoice(choice);
    setCurrentState('consequence');
  };

  const handleEvent2Complete = (choice: string) => {
    setSelectedChoice(choice);
    setCurrentState('consequence2');
  };

  if (currentState === 'welcome') {
    return <WelcomeScreen onStartAdventure={() => setCurrentState('login')} />;
  }

  if (currentState === 'login') {
    return <LoginScreen onLogin={() => setCurrentState('setup')} />;
  }

  if (currentState === 'setup') {
    return (
      <PlayerSetupScreen 
        onSetupComplete={() => setCurrentState('profile')} 
        onGoBack={() => setCurrentState('welcome')}
      />
    );
  }

  if (currentState === 'profile') {
    return (
      <ProfileSetupScreen 
        onProfileComplete={() => setCurrentState('assets')}
      />
    );
  }

  if (currentState === 'assets') {
    return (
      <AssetRevealScreen 
        onContinue={() => setCurrentState('dashboard')}
      />
    );
  }

  if (currentState === 'rental-market') {
    return (
      <RentalMarketChallenge 
        onGoBack={() => setCurrentState('dashboard')}
        onComplete={handleChallengeComplete}
      />
    );
  }

  if (currentState === 'consequence') {
    return (
      <ConsequenceScreen 
        selectedChoice={selectedChoice}
        onContinue={() => setCurrentState('challenge1-event2')}
      />
    );
  }

  if (currentState === 'challenge1-event2') {
    return (
      <Challenge1Event2 
        onGoBack={() => setCurrentState('dashboard')}
        onComplete={handleEvent2Complete}
      />
    );
  }

  if (currentState === 'consequence2') {
    return (
      <ConsequenceScreen2 
        selectedChoice={selectedChoice}
        onContinue={() => setCurrentState('dashboard')}
      />
    );
  }

  return <Dashboard onNavigateToChallenge={(challenge) => setCurrentState(challenge as AppState)} />;
}