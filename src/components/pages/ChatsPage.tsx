import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Send, 
  Paperclip, 
  Smile, 
  MoreVertical,
  Search,
  Plus,
  Phone,
  Video,
  Info,
  Archive,
  Trash2,
  Check,
  CheckCheck
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { generateMockChats, MockChat, MockMessage } from '../mockData';
import { formatISTTime, formatISTDate, formatRelativeTime, isSameDayIST } from '../../utils/timeUtils';

export default function ChatsPage() {
  const [chats, setChats] = useState<MockChat[]>([]);
  const [selectedChat, setSelectedChat] = useState<MockChat | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setChats(generateMockChats(8));
      setLoading(false);
    }, 1000);
  }, []);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message: MockMessage = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'current-user',
      timestamp: new Date(),
      isRead: false
    };

    setSelectedChat(prev => {
      if (!prev) return null;
      return {
        ...prev,
        messages: [...prev.messages, message],
        lastMessage: newMessage,
        lastMessageTime: new Date()
      };
    });

    setNewMessage('');
  };

  const formatTime = (date: Date) => {
    return formatISTTime(date, { showSeconds: false, format: '12h' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    
    if (isSameDayIST(date, today)) {
      return 'Today';
    } else {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (isSameDayIST(date, yesterday)) {
        return 'Yesterday';
      } else {
        return formatISTDate(date);
      }
    }
  };

  const getUnreadCount = (chat: MockChat) => {
    return chat.messages.filter(msg => msg.sender !== 'current-user' && !msg.isRead).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Messages</h1>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="text-gray-600">
                <Search className="w-4 h-4" />
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-3 py-2 rounded-lg">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
          {/* Chat List Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
              {/* Search */}
              <div className="p-4 border-b border-gray-100">
          <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

              {/* Chat List */}
              <div className="flex-1 overflow-y-auto">
                {loading ? (
                  <div className="p-4 space-y-3">
                    {[...Array(5)].map((_, index) => (
                      <div key={index} className="animate-pulse">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gray-200 rounded-full" />
                          <div className="flex-1">
                            <div className="h-4 bg-gray-200 rounded mb-2" />
                            <div className="h-3 bg-gray-200 rounded w-3/4" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-2">
                    {filteredChats.map((chat) => {
                      const unreadCount = getUnreadCount(chat);
                      const isSelected = selectedChat?.id === chat.id;

                      return (
            <motion.div
              key={chat.id}
                          onClick={() => setSelectedChat(chat)}
                          className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? 'bg-blue-50 border border-blue-200'
                              : 'hover:bg-gray-50'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                                <AvatarImage src={chat.avatar} />
                                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                                  {chat.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                              {chat.isOnline && (
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                              )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                                <h3 className={`font-semibold text-sm truncate ${
                                  unreadCount > 0 ? 'text-gray-900' : 'text-gray-700'
                                }`}>
                                  {chat.name}
                                </h3>
                                <span className="text-xs text-gray-500">
                                  {formatTime(chat.lastMessageTime)}
                                </span>
                  </div>
                              <div className="flex items-center justify-between">
                                <p className={`text-sm truncate ${
                                  unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-600'
                                }`}>
                    {chat.lastMessage}
                  </p>
                                {unreadCount > 0 && (
                                  <Badge className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                                    {unreadCount}
                    </Badge>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
                      );
                    })}
                      </div>
                  )}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            {selectedChat ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={selectedChat.avatar} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                          {selectedChat.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {selectedChat.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      )}
            </div>
            <div>
                      <h3 className="font-semibold text-gray-900">{selectedChat.name}</h3>
                      <p className="text-sm text-gray-500">
                        {selectedChat.isOnline ? 'Online' : `Last seen ${formatRelativeTime(selectedChat.lastMessageTime)}`}
                      </p>
            </div>
          </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <Info className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                </div>
              </div>

                {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <AnimatePresence>
                    {selectedChat.messages.map((message) => {
                      const isCurrentUser = message.sender === 'current-user';
                      
                      return (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                          className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                            isCurrentUser
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{message.content}</p>
                            <div className={`flex items-center justify-end mt-1 space-x-1 ${
                              isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              <span className="text-xs">{formatTime(message.timestamp)}</span>
                              {isCurrentUser && (
                                <div className="flex items-center">
                                  {message.isRead ? (
                                    <CheckCheck className="w-3 h-3" />
                                  ) : (
                                    <Check className="w-3 h-3" />
                                  )}
                </div>
              )}
                        </div>
                        </div>
                      </motion.div>
                      );
                    })}
                  </AnimatePresence>
                  </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <div className="flex-1">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="text-gray-600">
                      <Smile className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg"
                    >
                      <Send className="w-4 h-4" />
                      </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a chat from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full w-14 h-14 shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}