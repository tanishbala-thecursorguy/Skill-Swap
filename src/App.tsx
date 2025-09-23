import React, { useState, useEffect } from 'react';
import EntranceScreen from './components/EntranceScreen';
import LoginPage from './components/LoginPage';
import OnboardingScreen from './components/OnboardingScreen';
import MainApp from './components/MainApp';

type AppState = 'entrance' | 'login' | 'onboarding' | 'main';

interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  bio?: string;
  skills?: string[];
  avatar?: string;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('entrance');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    console.log('App started, current state:', appState);
    
    // Move from entrance to login after 3 seconds
    const timer = setTimeout(() => {
      console.log('Moving from entrance to login');
      setAppState('login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData: User) => {
    console.log('User logged in:', userData);
    setUser(userData);
    
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem(`onboarding_completed_${userData.id}`);
    
    if (hasCompletedOnboarding) {
      // Load onboarding data
      const onboardingData = localStorage.getItem(`onboarding_data_${userData.id}`);
      if (onboardingData) {
        try {
          const data = JSON.parse(onboardingData);
          setUser({
            ...userData,
            username: data.username,
            bio: data.bio,
            skills: data.skills
          });
        } catch (error) {
          console.error('Error parsing onboarding data:', error);
        }
      }
      setAppState('main');
    } else {
      setAppState('onboarding');
    }
  };

  const handleOnboardingComplete = () => {
    console.log('Onboarding completed');
    
    // Save onboarding data
    if (user) {
      const onboardingData = {
        username: user.username,
        bio: user.bio,
        skills: user.skills
      };
      localStorage.setItem(`onboarding_completed_${user.id}`, 'true');
      localStorage.setItem(`onboarding_data_${user.id}`, JSON.stringify(onboardingData));
    }
    
    setAppState('main');
  };

  const handleLogout = () => {
    console.log('User logged out');
    setUser(null);
    setAppState('login');
  };

  console.log('App rendering, current state:', appState, 'user:', user);

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      {appState === 'entrance' && <EntranceScreen />}
      {appState === 'login' && <LoginPage onLogin={handleLogin} />}
      {appState === 'onboarding' && (
        <OnboardingScreen 
          onComplete={handleOnboardingComplete} 
          onSkip={() => setAppState('main')}
        />
      )}
      {appState === 'main' && user && (
        <MainApp 
          user={user} 
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}