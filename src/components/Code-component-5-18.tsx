import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Home, Users, Calendar, MessageCircle, Plus } from 'lucide-react';
import TopBar from './TopBar';
import HomePage from './pages/HomePage';
import TeamsPage from './pages/TeamsPage';
import EventsPage from './pages/EventsPage';
import ChatsPage from './pages/ChatsPage';
import ProfilePage from './pages/ProfilePage';
import CreatePostModal from './CreatePostModal';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface MainAppProps {
  user: User;
  onLogout: () => void;
}

type ActivePage = 'home' | 'teams' | 'events' | 'chats' | 'profile';

export default function MainApp({ user, onLogout }: MainAppProps) {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [showCreatePost, setShowCreatePost] = useState(false);

  const navigationItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'teams', icon: Users, label: 'Teams' },
    { id: 'events', icon: Calendar, label: 'Events' },
    { id: 'chats', icon: MessageCircle, label: 'Chats' },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage user={user} />;
      case 'teams':
        return <TeamsPage user={user} />;
      case 'events':
        return <EventsPage user={user} />;
      case 'chats':
        return <ChatsPage user={user} />;
      case 'profile':
        return <ProfilePage user={user} onLogout={onLogout} />;
      default:
        return <HomePage user={user} />;
    }
  };

  return (
    <div className="size-full bg-black flex flex-col overflow-hidden">
      {/* Top Bar */}
      <TopBar 
        user={user} 
        onProfileClick={() => setActivePage('profile')}
        onCreatePost={() => setShowCreatePost(true)}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="size-full"
        >
          {renderPage()}
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-black/80 backdrop-blur-xl border-t border-white/10 px-4 py-2 safe-area-pb">
        <div className="flex items-center justify-around">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => setActivePage(item.id as ActivePage)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-purple-600/20 text-purple-400' 
                    : 'text-gray-500 hover:text-gray-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Icon size={20} />
                </motion.div>
                <span className="text-xs mt-1">{item.label}</span>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 w-1 h-1 bg-purple-400 rounded-full"
                    layoutId="activeIndicator"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePostModal 
          onClose={() => setShowCreatePost(false)}
          user={user}
        />
      )}
    </div>
  );
}