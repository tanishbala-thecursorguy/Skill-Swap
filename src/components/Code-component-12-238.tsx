import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Users, 
  MessageSquare, 
  Heart, 
  UserPlus, 
  Calendar,
  X,
  Check,
  ArrowRight
} from 'lucide-react';
import { Button } from './ui/button';

interface Notification {
  id: string;
  type: 'skillswap_request' | 'message' | 'like' | 'follow' | 'event' | 'post';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired?: boolean;
  avatar?: string;
  userId?: string;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileClick: (userId: string) => void;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'skillswap_request',
    title: 'New Skill Swap Request',
    message: 'Sarah Kim wants to learn React from you in exchange for teaching Python',
    timestamp: '2m ago',
    read: false,
    actionRequired: true,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=40&h=40&fit=crop&crop=face',
    userId: '2'
  },
  {
    id: '2',
    type: 'message',
    title: 'New Message',
    message: 'David Chen sent you a message about the React workshop',
    timestamp: '5m ago',
    read: false,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    userId: '3'
  },
  {
    id: '3',
    type: 'like',
    title: 'Post Liked',
    message: 'Emma Rodriguez and 12 others liked your post about Machine Learning',
    timestamp: '10m ago',
    read: true,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    userId: '4'
  },
  {
    id: '4',
    type: 'skillswap_request',
    title: 'Skill Swap Accepted',
    message: 'Michael Brown accepted your skill swap request for Node.js ↔ Python',
    timestamp: '15m ago',
    read: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    userId: '5'
  },
  {
    id: '5',
    type: 'event',
    title: 'Event Reminder',
    message: 'React Hooks Workshop starts in 1 hour',
    timestamp: '1h ago',
    read: false
  },
  {
    id: '6',
    type: 'post',
    title: 'New Post from Connection',
    message: 'Lisa Wang shared insights about CSS Grid techniques',
    timestamp: '2h ago',
    read: true,
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=40&h=40&fit=crop&crop=face',
    userId: '6'
  }
];

export default function NotificationPanel({ isOpen, onClose, onProfileClick }: NotificationPanelProps) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [selectedTab, setSelectedTab] = useState<'all' | 'requests' | 'messages'>('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'skillswap_request':
        return <Users size={16} className="text-purple-400" />;
      case 'message':
        return <MessageSquare size={16} className="text-blue-400" />;
      case 'like':
        return <Heart size={16} className="text-red-400" />;
      case 'follow':
        return <UserPlus size={16} className="text-green-400" />;
      case 'event':
        return <Calendar size={16} className="text-orange-400" />;
      case 'post':
        return <ArrowRight size={16} className="text-gray-400" />;
      default:
        return <Bell size={16} className="text-gray-400" />;
    }
  };

  const handleAcceptRequest = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, actionRequired: false, read: true }
          : notif
      )
    );
  };

  const handleDeclineRequest = (notificationId: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const filteredNotifications = notifications.filter(notif => {
    if (selectedTab === 'requests') return notif.type === 'skillswap_request';
    if (selectedTab === 'messages') return notif.type === 'message';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Panel */}
          <motion.div
            className="fixed top-0 right-0 h-full w-80 bg-card border-l border-border z-50 overflow-hidden"
            initial={{ x: 320 }}
            animate={{ x: 0 }}
            exit={{ x: 320 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell size={20} className="text-primary" />
                  <h2 className="text-lg text-card-foreground">Notifications</h2>
                  {unreadCount > 0 && (
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-muted-foreground hover:text-card-foreground"
                >
                  <X size={18} />
                </Button>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 bg-muted rounded-lg p-1">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'requests', label: 'Requests' },
                  { id: 'messages', label: 'Messages' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id as any)}
                    className={`flex-1 py-2 px-3 rounded-md text-xs transition-all ${
                      selectedTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-card-foreground'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <Bell size={48} className="mb-2 opacity-50" />
                  <p>No notifications</p>
                </div>
              ) : (
                <div className="p-2">
                  {filteredNotifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      className={`p-3 rounded-lg border mb-2 transition-all ${
                        notification.read
                          ? 'bg-muted/50 border-border/50'
                          : 'bg-accent border-accent-foreground/20'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => {
                        markAsRead(notification.id);
                        if (notification.userId) {
                          onProfileClick(notification.userId);
                        }
                      }}
                    >
                      <div className="flex items-start gap-3">
                        {notification.avatar ? (
                          <img
                            src={notification.avatar}
                            alt=""
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            {getNotificationIcon(notification.type)}
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {getNotificationIcon(notification.type)}
                            <p className="text-xs text-card-foreground truncate">
                              {notification.title}
                            </p>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                            )}
                          </div>
                          
                          <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
                            {notification.message}
                          </p>
                          
                          <p className="text-xs text-muted-foreground">
                            {notification.timestamp}
                          </p>

                          {notification.actionRequired && (
                            <div className="flex gap-2 mt-3">
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAcceptRequest(notification.id);
                                }}
                                className="h-7 px-3 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
                              >
                                <Check size={12} className="mr-1" />
                                Accept
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeclineRequest(notification.id);
                                }}
                                className="h-7 px-3 text-xs"
                              >
                                <X size={12} className="mr-1" />
                                Decline
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}