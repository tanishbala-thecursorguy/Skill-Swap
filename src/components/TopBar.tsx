import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface TopBarProps {
  user: User;
  onProfileClick: () => void;
  onCreatePost: () => void;
  onNotificationsClick: () => void;
  showCreatePost?: boolean;
}

export default function TopBar({ user, onProfileClick, onCreatePost, onNotificationsClick, showCreatePost = true }: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3 safe-area-pt">
      <div className="flex items-center justify-between">
        {/* Profile Avatar */}
        <motion.button
          onClick={onProfileClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          <Avatar className="w-10 h-10 border-2 border-primary/30">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          {/* Online indicator */}
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
        </motion.button>

        {/* Logo */}
        <motion.div
          className="text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <h1 className="text-xl text-primary tracking-wider">
            Skill-Swap
          </h1>
          <motion.div
            className="h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mt-1"
            animate={{ 
              opacity: [0.5, 1, 0.5],
              scaleX: [0.8, 1.2, 0.8]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Notifications Button */}
          <motion.button
            onClick={onNotificationsClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 text-muted-foreground hover:text-card-foreground rounded-full hover:bg-accent transition-colors"
          >
            <Bell size={20} />
            
            {/* Notification badge */}
            <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
              3
            </div>
          </motion.button>

          {/* Create Post Button - Only show on home page */}
          {showCreatePost && (
            <motion.button
              onClick={onCreatePost}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 0 20px rgba(var(--primary), 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 bg-gradient-to-r from-primary to-primary/80 rounded-full shadow-lg"
            >
              <Plus size={20} className="text-primary-foreground" />
              
              {/* Button glow effect */}
              <motion.div
                className="absolute inset-0 bg-primary/50 rounded-full opacity-30 blur-md"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Ripple effect on tap */}
              <motion.div
                className="absolute inset-0 bg-primary-foreground/20 rounded-full"
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 0, opacity: 1 }}
                whileTap={{ 
                  scale: [0, 1.5],
                  opacity: [1, 0],
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}