import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MoreVertical, 
  Send, 
  ArrowLeft, 
  Bot,
  NotebookPen,
  X,
  Bookmark,
  Tag,
  Users,
  UserPlus,
  MessageSquare
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { mockUsers } from '../mockData';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'system';
}

interface Chat {
  id: string;
  participant: typeof mockUsers[0];
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[];
}

interface Note {
  id: string;
  content: string;
  timestamp: string;
  tags: string[];
  isBookmarked: boolean;
}

interface Team {
  id: string;
  name: string;
  members: string[];
  hasGroupChat?: boolean;
}

interface ChatsPageProps {
  user: User;
}

const mockChats: Chat[] = [
  {
    id: '1',
    participant: mockUsers[1],
    lastMessage: 'Thanks for the React session!',
    timestamp: '2m ago',
    unreadCount: 0,
    messages: [
      { id: '1', senderId: '1', content: 'Hi! Ready for our React session?', timestamp: '10:30 AM', type: 'text' },
      { id: '2', senderId: '2', content: 'Absolutely! I\'ve prepared some questions about hooks.', timestamp: '10:32 AM', type: 'text' },
      { id: '3', senderId: '1', content: 'Perfect! Let\'s start with useState and useEffect.', timestamp: '10:35 AM', type: 'text' },
      { id: '4', senderId: '2', content: 'Thanks for the React session!', timestamp: '11:45 AM', type: 'text' },
    ]
  },
  {
    id: '2',
    participant: mockUsers[2],
    lastMessage: 'The Flutter workshop was amazing!',
    timestamp: '1h ago',
    unreadCount: 2,
    messages: [
      { id: '1', senderId: '3', content: 'Ready to dive into Flutter development?', timestamp: '9:00 AM', type: 'text' },
      { id: '2', senderId: '1', content: 'Yes! I\'ve set up my development environment.', timestamp: '9:05 AM', type: 'text' },
      { id: '3', senderId: '3', content: 'Great! Let\'s build a simple app together.', timestamp: '9:10 AM', type: 'text' },
      { id: '4', senderId: '3', content: 'The Flutter workshop was amazing!', timestamp: '10:30 AM', type: 'text' },
    ]
  },
  {
    id: '3',
    participant: mockUsers[3],
    lastMessage: 'Can we schedule another ML session?',
    timestamp: '2h ago',
    unreadCount: 0,
    messages: [
      { id: '1', senderId: '4', content: 'Let\'s explore machine learning together!', timestamp: '2:00 PM', type: 'text' },
      { id: '2', senderId: '1', content: 'I\'m excited to learn about neural networks.', timestamp: '2:05 PM', type: 'text' },
      { id: '3', senderId: '4', content: 'We\'ll start with the basics and build up.', timestamp: '2:10 PM', type: 'text' },
      { id: '4', senderId: '4', content: 'Can we schedule another ML session?', timestamp: '3:30 PM', type: 'text' },
    ]
  }
];

export default function ChatsPage({ user }: ChatsPageProps) {
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarType, setSidebarType] = useState<'ai' | 'notes' | null>(null);
  const [aiMessages, setAiMessages] = useState<Message[]>([]);
  const [aiInput, setAiInput] = useState('');
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [teamModalType, setTeamModalType] = useState<'create' | 'add'>('create');
  const [newTeamName, setNewTeamName] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [userTeams, setUserTeams] = useState<Team[]>([
    { id: '1', name: 'React Study Group', members: [user.id, '2'], hasGroupChat: true },
    { id: '2', name: 'UI/UX Design Team', members: [user.id, '3', '4'], hasGroupChat: true }
  ]);
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      content: 'Remember to practice useState hooks daily',
      timestamp: '2h ago',
      tags: ['React', 'Hooks'],
      isBookmarked: true
    },
    {
      id: '2',
      content: 'Flutter hot reload speeds up development significantly',
      timestamp: '1d ago',
      tags: ['Flutter', 'Development'],
      isBookmarked: false
    }
  ]);
  const [newNote, setNewNote] = useState('');
  const [newNoteTags, setNewNoteTags] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const aiMessagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom(messagesEndRef);
  }, [activeChat?.messages]);

  useEffect(() => {
    scrollToBottom(aiMessagesEndRef);
  }, [aiMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    setActiveChat({
      ...activeChat,
      messages: [...activeChat.messages, message]
    });

    setNewMessage('');
  };

  const handleAiMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      content: aiInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    setAiMessages(prev => [...prev, userMessage]);
    setAiInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        senderId: 'ai',
        content: generateAiResponse(userMessage.content),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      setAiMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAiResponse = (input: string): string => {
    const responses = [
      "That's a great question about skill development! Here are some key points to consider...",
      "Based on your learning goals, I'd recommend focusing on these areas first...",
      "Here's how you can approach that skill swap effectively...",
      "Let me help you understand the best practices for that technology...",
      "That's an interesting challenge! Here's a step-by-step approach...",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const note: Note = {
      id: Date.now().toString(),
      content: newNote,
      timestamp: 'Just now',
      tags: newNoteTags.split(',').map(tag => tag.trim()).filter(Boolean),
      isBookmarked: false
    };

    setNotes(prev => [note, ...prev]);
    setNewNote('');
    setNewNoteTags('');
  };

  const handleCreateTeam = () => {
    if (!newTeamName.trim() || !activeChat) return;
    
    const newTeam: Team = {
      id: Date.now().toString(),
      name: newTeamName,
      members: [user.id, activeChat.participant.id],
      hasGroupChat: true
    };

    setUserTeams(prev => [...prev, newTeam]);
    setNewTeamName('');
    setShowTeamModal(false);
    // Show success message
    alert(`Team "${newTeamName}" created successfully!`);
  };

  const handleAddToTeam = () => {
    if (!selectedTeam || !activeChat) return;
    
    setUserTeams(prev => prev.map(team => 
      team.id === selectedTeam 
        ? { ...team, members: [...team.members, activeChat.participant.id] }
        : team
    ));
    
    setSelectedTeam('');
    setShowTeamModal(false);
    // Show success message
    const teamName = userTeams.find(t => t.id === selectedTeam)?.name;
    alert(`${activeChat.participant.name} added to ${teamName} successfully!`);
  };

  const handleOpenTeamChat = (team: Team) => {
    // Create a group chat for the team
    const groupChat: Chat = {
      id: `team-${team.id}`,
      participant: {
        ...mockUsers[0],
        name: team.name,
        avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=50&h=50&fit=crop'
      },
      lastMessage: 'Team chat created',
      timestamp: 'now',
      unreadCount: 0,
      messages: [
        {
          id: '1',
          senderId: 'system',
          content: `Welcome to ${team.name} group chat!`,
          timestamp: 'now',
          type: 'system'
        }
      ]
    };
    setActiveChat(groupChat);
  };

  const toggleBookmark = (noteId: string) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, isBookmarked: !note.isBookmarked }
        : note
    ));
  };

  const filteredChats = mockChats.filter(chat =>
    chat.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openSidebar = (type: 'ai' | 'notes') => {
    setSidebarType(type);
    setShowSidebar(true);
  };

  const closeSidebar = () => {
    setShowSidebar(false);
    setSidebarType(null);
  };

  return (
    <div className="h-full bg-background flex">
      {/* Chat List */}
      <div className={`${activeChat ? 'hidden md:block' : 'block'} w-full md:w-80 bg-card border-r border-border flex flex-col`}>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl text-card-foreground">Chats</h1>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-muted border-border"
            />
          </div>
        </div>

        {/* Team Chats */}
        {userTeams.filter(team => team.hasGroupChat).length > 0 && (
          <div className="px-4 py-2">
            <h3 className="text-sm text-muted-foreground mb-2">Team Chats</h3>
            <div className="space-y-1">
              {userTeams.filter(team => team.hasGroupChat).map((team) => (
                <motion.button
                  key={team.id}
                  onClick={() => handleOpenTeamChat(team)}
                  className="w-full p-2 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <MessageSquare size={14} className="text-primary-foreground" />
                  </div>
                  <span className="text-sm text-card-foreground truncate">{team.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map((chat) => (
            <motion.div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`p-4 border-b border-border cursor-pointer transition-all ${
                activeChat?.id === chat.id
                  ? 'bg-primary/10 border-l-4 border-l-primary'
                  : 'hover:bg-muted/50'
              }`}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={chat.participant.avatar} alt={chat.participant.name} />
                    <AvatarFallback>
                      {chat.participant.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-card rounded-full" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-card-foreground truncate">{chat.participant.name}</h3>
                    <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground truncate mb-2">
                    {chat.lastMessage}
                  </p>

                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {chat.participant.skillsToTeach[0]}
                    </Badge>
                    {chat.unreadCount > 0 && (
                      <div className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                        {chat.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {activeChat ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-border bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveChat(null)}
                  className="md:hidden"
                >
                  <ArrowLeft size={18} />
                </Button>
                
                <Avatar className="w-10 h-10">
                  <AvatarImage src={activeChat.participant.avatar} alt={activeChat.participant.name} />
                  <AvatarFallback>
                    {activeChat.participant.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <h2 className="text-card-foreground">{activeChat.participant.name}</h2>
                  <p className="text-sm text-green-500">Online</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => openSidebar('ai')}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Bot size={18} className="text-muted-foreground" />
                </motion.button>
                
                <motion.button
                  onClick={() => openSidebar('notes')}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <NotebookPen size={18} className="text-muted-foreground" />
                </motion.button>

                <div className="relative">
                  <motion.button
                    onClick={() => setShowMoreOptions(!showMoreOptions)}
                    className="p-2 hover:bg-muted rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MoreVertical size={18} className="text-muted-foreground" />
                  </motion.button>

                  {/* More Options Dropdown */}
                  {showMoreOptions && (
                    <motion.div
                      className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="py-2">
                        <button
                          onClick={() => {
                            setTeamModalType('create');
                            setShowTeamModal(true);
                            setShowMoreOptions(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-muted flex items-center gap-2 text-card-foreground"
                        >
                          <Users size={16} />
                          Make Team
                        </button>
                        <button
                          onClick={() => {
                            setTeamModalType('add');
                            setShowTeamModal(true);
                            setShowMoreOptions(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-muted flex items-center gap-2 text-card-foreground"
                        >
                          <UserPlus size={16} />
                          Add to Team
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeChat.messages.map((message) => (
              <motion.div
                key={message.id}
                className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.senderId === user.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-card-foreground'
                }`}>
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.senderId === user.id ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {message.timestamp}
                  </p>
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1"
              />
              <motion.button
                type="submit"
                disabled={!newMessage.trim()}
                className={`p-2 rounded-full transition-all ${
                  newMessage.trim()
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
                whileHover={newMessage.trim() ? { scale: 1.05 } : {}}
                whileTap={newMessage.trim() ? { scale: 0.95 } : {}}
              >
                <Send size={18} />
              </motion.button>
            </form>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-background">
          <div className="text-center space-y-4">
            <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <Bot size={32} className="text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg text-card-foreground mb-2">Welcome to Skill-Swap Chat</h3>
              <p className="text-muted-foreground">Select a conversation to start chatting</p>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
            />
            
            <motion.div
              className="fixed top-0 right-0 h-full w-80 bg-card border-l border-border z-50 overflow-hidden"
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Sidebar Header */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {sidebarType === 'ai' ? <Bot size={20} /> : <NotebookPen size={20} />}
                    <h3 className="text-lg text-card-foreground">
                      {sidebarType === 'ai' ? 'AI Assistant' : 'Notes'}
                    </h3>
                  </div>
                  <Button variant="ghost" size="sm" onClick={closeSidebar}>
                    <X size={18} />
                  </Button>
                </div>
              </div>

              {/* AI Assistant */}
              {sidebarType === 'ai' && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {aiMessages.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        <Bot size={48} className="mx-auto mb-2 opacity-50" />
                        <p>Ask me anything about skill swapping!</p>
                      </div>
                    )}
                    
                    {aiMessages.map((message) => (
                      <motion.div
                        key={message.id}
                        className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${
                          message.senderId === user.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-card-foreground'
                        }`}>
                          {message.content}
                        </div>
                      </motion.div>
                    ))}
                    <div ref={aiMessagesEndRef} />
                  </div>

                  <div className="p-4 border-t border-border">
                    <form onSubmit={handleAiMessage} className="flex gap-2">
                      <Input
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder="Ask AI assistant..."
                        className="flex-1"
                      />
                      <Button type="submit" size="sm" disabled={!aiInput.trim()}>
                        <Send size={16} />
                      </Button>
                    </form>
                  </div>
                </div>
              )}

              {/* Notes */}
              {sidebarType === 'notes' && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {notes.map((note) => (
                      <motion.div
                        key={note.id}
                        className="bg-muted rounded-lg p-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm text-card-foreground">{note.content}</p>
                          <motion.button
                            onClick={() => toggleBookmark(note.id)}
                            className={`ml-2 ${note.isBookmarked ? 'text-yellow-500' : 'text-muted-foreground'}`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Bookmark size={14} fill={note.isBookmarked ? 'currentColor' : 'none'} />
                          </motion.button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {note.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">{note.timestamp}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="p-4 border-t border-border space-y-3">
                    <form onSubmit={handleAddNote} className="space-y-2">
                      <Textarea
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder="Add a note..."
                        className="resize-none"
                        rows={3}
                      />
                      <Input
                        value={newNoteTags}
                        onChange={(e) => setNewNoteTags(e.target.value)}
                        placeholder="Tags (comma separated)"
                        className="text-sm"
                      />
                      <Button type="submit" className="w-full" disabled={!newNote.trim()}>
                        Add Note
                      </Button>
                    </form>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Team Modal */}
      {showTeamModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-card-foreground">
                {teamModalType === 'create' ? 'Create New Team' : 'Add to Team'}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTeamModal(false)}
              >
                <X size={18} />
              </Button>
            </div>

            {teamModalType === 'create' ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Create a new team with {activeChat?.participant.name}
                </p>
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Team Name</label>
                  <Input
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    placeholder="Enter team name"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowTeamModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateTeam}
                    disabled={!newTeamName.trim()}
                    className="flex-1"
                  >
                    Create Team
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Add {activeChat?.participant.name} to an existing team
                </p>
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Select Team</label>
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a team" />
                    </SelectTrigger>
                    <SelectContent>
                      {userTeams.map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowTeamModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddToTeam}
                    disabled={!selectedTeam}
                    className="flex-1"
                  >
                    Add to Team
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Overlay to close dropdown */}
      {showMoreOptions && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMoreOptions(false)}
        />
      )}
    </div>
  );
}