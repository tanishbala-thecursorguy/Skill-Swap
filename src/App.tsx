import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import EntranceScreen from './components/EntranceScreen';
import AuthScreen from './components/AuthScreen';
import OnboardingScreen from './components/OnboardingScreen';
import MainApp from './components/MainApp';

type AppState = 'entrance' | 'auth' | 'onboarding' | 'main';
type Theme = 'dark' | 'light' | 'pink' | 'blue';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  position: string;
  experience: number;
  skillsToTeach: string[];
  skillsToLearn: string[];
  skillSwapCount: number;
  rating: number;
  reviewCount: number;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  achievements: string[];
  joinedDate: string;
}

const mockUser: User = {
  id: '1',
  name: 'Alex Chen',
  username: 'alexchen',
  email: 'alex.chen@skillswap.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  bio: 'Full-stack developer passionate about AI and machine learning. Love teaching others and learning new technologies.',
  location: 'San Francisco, CA',
  company: 'TechCorp Inc.',
  position: 'Senior Software Engineer',
  experience: 5,
  skillsToTeach: ['React', 'Node.js', 'Python', 'Machine Learning'],
  skillsToLearn: ['Blockchain', 'Mobile Development', 'UI/UX Design', 'Data Science'],
  skillSwapCount: 47,
  rating: 4.8,
  reviewCount: 23,
  githubUrl: 'https://github.com/alexchen',
  linkedinUrl: 'https://linkedin.com/in/alexchen',
  portfolioUrl: 'https://alexchen.dev',
  achievements: ['Top Contributor', 'Mentor of the Month', '100+ Skill Swaps'],
  joinedDate: '2023-01-15'
};

export default function App() {
  const [appState, setAppState] = useState<AppState>('entrance');
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    // Simulate entrance screen timing (4 seconds)
    const timer = setTimeout(() => {
      setAppState('auth');
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.className = theme;
  }, [theme]);

  const handleLogin = () => {
    setAppState('onboarding');
  };

  const handleOnboardingComplete = (userData: Partial<User>) => {
    const newUser = { ...mockUser, ...userData };
    setUser(newUser);
    setAppState('main');
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('auth');
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  return (
    <div className={`size-full bg-black overflow-hidden ${theme}`}>
      <AnimatePresence mode="wait">
        {appState === 'entrance' && (
          <motion.div
            key="entrance"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <EntranceScreen />
          </motion.div>
        )}
        {appState === 'auth' && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AuthScreen onLogin={handleLogin} />
          </motion.div>
        )}
        {appState === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <OnboardingScreen onComplete={handleOnboardingComplete} />
          </motion.div>
        )}
        {appState === 'main' && user && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <MainApp 
              user={user} 
              onLogout={handleLogout}
              theme={theme}
              onThemeChange={handleThemeChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}