import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Bot, 
  Video, 
  Phone, 
  MoreVertical, 
  Send,
  Smile,
  Paperclip,
  ArrowLeft
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  isOnline: boolean;
  isAI?: boolean;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  time: string;
  type: 'text' | 'system';
}

const mockChats: Chat[] = [
  {
    id: 'ai-bot',
    name: 'SkillSwap AI Assistant',
    avatar: '',
    lastMessage: 'I can help you find the perfect skill exchange partner!',
    time: 'now',
    unread: 0,
    isOnline: true,
    isAI: true
  },
  {
    id: '1',
    name: 'Sarah Kim',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Great session on design systems! When can we do the next one?',
    time: '5m',
    unread: 2,
    isOnline: true
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Thanks for the React tips! The blockchain session is tomorrow at 3pm',
    time: '1h',
    unread: 0,
    isOnline: false
  },
  {
    id: '3',
    name: 'Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'The Python workshop was amazing! Let me know if you need help with ML',
    time: '2h',
    unread: 1,
    isOnline: true
  }
];

interface ChatsPageProps {
  user: User;
}

export default function ChatsPage({ user }: ChatsPageProps) {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: selectedChat?.id || '',
      content: 'Hey! Ready for our React session?',
      time: '10:30 AM',
      type: 'text'
    },
    {
      id: '2',
      senderId: user.id,
      content: 'Absolutely! I have my notes ready. Should we start with hooks?',
      time: '10:32 AM',
      type: 'text'
    }
  ]);

  const filteredChats = mockChats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedChat) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      content: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };
    
    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  const generateMeetLink = () => {
    const meetId = Math.random().toString(36).substring(2, 15);
    const meetLink = `https://meet.google.com/${meetId}`;
    
    const systemMessage: Message = {
      id: Date.now().toString(),
      senderId: 'system',
      content: `Google Meet session created: ${meetLink}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'system'
    };
    
    setMessages([...messages, systemMessage]);
  };

  if (selectedChat) {
    return (
      <div className="size-full bg-black flex flex-col">
        {/* Chat Header */}
        <div className="bg-black/90 backdrop-blur-xl border-b border-white/10 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => setSelectedChat(null)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={20} />
              </motion.button>
              
              <div className="flex items-center gap-3">
                {selectedChat.isAI ? (
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                  </div>
                ) : (
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedChat.avatar} alt={selectedChat.name} />
                      <AvatarFallback className="bg-purple-600 text-white">
                        {selectedChat.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {selectedChat.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
                    )}
                  </div>
                )}
                
                <div>
                  <h3 className="text-white">{selectedChat.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {selectedChat.isOnline ? 'Online' : 'Last seen 2h ago'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {!selectedChat.isAI && (
                <>
                  <motion.button
                    className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone size={20} />
                  </motion.button>
                  
                  <motion.button
                    onClick={generateMeetLink}
                    className="p-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Video size={20} />
                  </motion.button>
                </>
              )}
              
              <motion.button
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MoreVertical size={20} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'system' ? (
                <div className="bg-purple-600/20 border border-purple-500/30 rounded-xl px-4 py-2 max-w-xs">
                  <p className="text-purple-300 text-sm text-center">{message.content}</p>
                </div>
              ) : (
                <div className={`max-w-xs lg:max-w-md ${message.senderId === user.id ? 'ml-auto' : 'mr-auto'}`}>
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.senderId === user.id
                      ? 'bg-purple-600 text-white rounded-br-lg'
                      : selectedChat.isAI 
                        ? 'bg-gradient-to-br from-purple-500/20 to-purple-700/20 border border-purple-500/30 text-purple-100 rounded-bl-lg'
                        : 'bg-white/10 text-gray-100 rounded-bl-lg'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <p className="text-gray-500 text-xs mt-1 px-2">{message.time}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-black/90 backdrop-blur-xl border-t border-white/10 p-4">
          <div className="flex items-end gap-3">
            <motion.button
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Paperclip size={20} />
            </motion.button>
            
            <div className="flex-1 relative">
              <Input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20 rounded-2xl pr-12"
              />
              <motion.button
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Smile size={16} />
              </motion.button>
            </div>
            
            <motion.button
              onClick={handleSendMessage}
              className="p-3 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!messageInput.trim()}
            >
              <Send size={20} className="text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="size-full bg-black">
      {/* Header */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl text-white">Messages</h1>
          <motion.button
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MoreVertical size={20} />
          </motion.button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20 rounded-2xl pl-10"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-2 px-4">
          {filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                {chat.isAI ? (
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                    <Bot size={24} className="text-white" />
                  </div>
                ) : (
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={chat.avatar} alt={chat.name} />
                    <AvatarFallback className="bg-purple-600 text-white">
                      {chat.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                )}
                
                {chat.isOnline && !chat.isAI && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-black rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-white truncate">{chat.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-sm">{chat.time}</span>
                    {chat.unread > 0 && (
                      <div className="min-w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">{chat.unread}</span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-gray-400 text-sm truncate">{chat.lastMessage}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}