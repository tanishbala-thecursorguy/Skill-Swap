import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  Star,
  Filter,
  Bell
} from 'lucide-react';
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

interface Event {
  id: string;
  title: string;
  description: string;
  instructor: {
    name: string;
    avatar: string;
  };
  date: string;
  time: string;
  duration: number;
  location: 'virtual' | 'hybrid' | 'in-person';
  attendees: number;
  maxAttendees: number;
  skills: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  isRegistered: boolean;
  meetLink?: string;
  type: 'workshop' | 'session' | 'masterclass' | 'webinar';
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'React Hooks Deep Dive',
    description: 'Master custom hooks, useCallback, useMemo, and advanced patterns for optimal React performance.',
    instructor: {
      name: 'Sarah Kim',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
    },
    date: '2024-12-06',
    time: '19:00',
    duration: 120,
    location: 'virtual',
    attendees: 18,
    maxAttendees: 25,
    skills: ['React', 'Hooks', 'Performance'],
    level: 'intermediate',
    isRegistered: true,
    meetLink: 'https://meet.google.com/abc-defg-hij',
    type: 'workshop'
  },
  {
    id: '2',
    title: 'AI/ML Fundamentals',
    description: 'Introduction to machine learning concepts, algorithms, and practical applications using Python.',
    instructor: {
      name: 'Marcus Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    date: '2024-12-08',
    time: '18:00',
    duration: 90,
    location: 'virtual',
    attendees: 32,
    maxAttendees: 40,
    skills: ['Python', 'Machine Learning', 'AI'],
    level: 'beginner',
    isRegistered: false,
    type: 'masterclass'
  },
  {
    id: '3',
    title: 'Design System Workshop',
    description: 'Build scalable design systems with Figma, design tokens, and component documentation.',
    instructor: {
      name: 'Jordan Lee',
      avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&h=150&fit=crop&crop=face',
    },
    date: '2024-12-09',
    time: '20:00',
    duration: 150,
    location: 'virtual',
    attendees: 15,
    maxAttendees: 20,
    skills: ['Figma', 'Design Systems', 'UI/UX'],
    level: 'intermediate',
    isRegistered: false,
    type: 'workshop'
  },
  {
    id: '4',
    title: 'Blockchain Development Basics',
    description: 'Smart contracts, Solidity programming, and decentralized application development.',
    instructor: {
      name: 'Chris Park',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    },
    date: '2024-12-10',
    time: '19:30',
    duration: 180,
    location: 'virtual',
    attendees: 22,
    maxAttendees: 30,
    skills: ['Blockchain', 'Solidity', 'Web3'],
    level: 'beginner',
    isRegistered: true,
    type: 'masterclass'
  }
];

interface EventsPageProps {
  user: User;
}

export default function EventsPage({ user }: EventsPageProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [events, setEvents] = useState(mockEvents);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'registered' | 'available'>('all');

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();
  const today = new Date();

  // Get days in month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    if (direction === 'prev') {
      newDate.setMonth(currentMonth - 1);
    } else {
      newDate.setMonth(currentMonth + 1);
    }
    setSelectedDate(newDate);
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const handleRegister = (eventId: string) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { 
            ...event, 
            isRegistered: !event.isRegistered,
            attendees: event.isRegistered ? event.attendees - 1 : event.attendees + 1
          }
        : event
    ));
  };

  const filteredEvents = events.filter(event => {
    if (selectedFilter === 'registered') return event.isRegistered;
    if (selectedFilter === 'available') return !event.isRegistered;
    return true;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'advanced': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'workshop': return '🔨';
      case 'masterclass': return '🎓';
      case 'webinar': return '📺';
      default: return '📚';
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="size-full bg-black overflow-y-auto scrollbar-hide">
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-white mb-2">Events</h1>
              <p className="text-gray-400">Discover and join learning sessions</p>
            </div>
            
            <div className="flex items-center gap-2">
              <motion.button
                onClick={() => setViewMode('calendar')}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calendar size={20} />
              </motion.button>
              
              <motion.button
                className="p-3 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={20} className="text-white" />
              </motion.button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { id: 'all', label: 'All Events' },
              { id: 'registered', label: 'My Events' },
              { id: 'available', label: 'Available' },
            ].map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id as any)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>

          {/* Events List */}
          <div className="space-y-4">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-5 ${
                  event.isRegistered ? 'border-purple-500/30' : 'border-white/10'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{getTypeIcon(event.type)}</span>
                      <h3 className="text-white text-lg">{event.title}</h3>
                      {event.isRegistered && (
                        <div className="px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs">
                          Registered
                        </div>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{event.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {event.skills.slice(0, 3).map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs border border-purple-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                      <div className={`px-3 py-1 rounded-full text-xs border ${getLevelColor(event.level)}`}>
                        {event.level}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-gray-400 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      <span>{event.attendees}/{event.maxAttendees}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Video size={16} />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {event.isRegistered && event.meetLink && (
                      <motion.a
                        href={event.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Join Meet
                      </motion.a>
                    )}
                    
                    <motion.button
                      onClick={() => handleRegister(event.id)}
                      className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                        event.isRegistered
                          ? 'bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/30'
                          : 'bg-purple-600 hover:bg-purple-700 text-white'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {event.isRegistered ? 'Unregister' : 'Register'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="size-full bg-black overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl text-white">Events Calendar</h1>
            <p className="text-gray-400">Schedule your learning journey</p>
          </div>
          
          <div className="flex items-center gap-2">
            <motion.button
              onClick={() => setViewMode('list')}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter size={20} />
            </motion.button>
            
            <motion.button
              className="p-3 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={20} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Calendar Navigation */}
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => navigateMonth('prev')}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={20} />
          </motion.button>
          
          <h2 className="text-xl text-white">
            {monthNames[currentMonth]} {currentYear}
          </h2>
          
          <motion.button
            onClick={() => navigateMonth('next')}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 p-4">
        {/* Week days */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-gray-400 text-sm py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1 flex-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}
          
          {/* Days of the month */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const currentDate = new Date(currentYear, currentMonth, day);
            const dateEvents = getEventsForDate(currentDate);
            const isToday = currentDate.toDateString() === today.toDateString();
            const isPast = currentDate < today;
            
            return (
              <motion.div
                key={day}
                className={`aspect-square p-1 rounded-lg border transition-colors cursor-pointer ${
                  isToday
                    ? 'bg-purple-600/20 border-purple-500'
                    : isPast
                    ? 'bg-white/2 border-white/5 opacity-50'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
                whileHover={!isPast ? { scale: 1.05 } : {}}
                whileTap={!isPast ? { scale: 0.95 } : {}}
              >
                <div className="size-full flex flex-col">
                  <span className={`text-sm ${isToday ? 'text-purple-300' : 'text-white'}`}>
                    {day}
                  </span>
                  
                  {/* Event indicators */}
                  <div className="flex-1 flex flex-col gap-1 mt-1">
                    {dateEvents.slice(0, 3).map((event) => (
                      <motion.div
                        key={event.id}
                        className={`text-xs px-1 py-0.5 rounded text-center truncate ${
                          event.isRegistered
                            ? 'bg-purple-600 text-white'
                            : 'bg-blue-600/70 text-blue-100'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        title={event.title}
                      >
                        {event.title}
                      </motion.div>
                    ))}
                    
                    {dateEvents.length > 3 && (
                      <div className="text-xs text-gray-400 text-center">
                        +{dateEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Today's Events */}
      {getEventsForDate(today).length > 0 && (
        <div className="border-t border-white/10 p-4">
          <h3 className="text-white mb-3 flex items-center gap-2">
            <Star size={16} className="text-purple-400" />
            Today's Events
          </h3>
          <div className="space-y-2">
            {getEventsForDate(today).map((event) => (
              <motion.div
                key={event.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getTypeIcon(event.type)}</span>
                  <div>
                    <h4 className="text-white text-sm">{event.title}</h4>
                    <p className="text-gray-400 text-xs">{event.time} • {event.duration}min</p>
                  </div>
                </div>
                
                {event.isRegistered && (
                  <div className="flex items-center gap-2">
                    <motion.button
                      className="p-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Bell size={16} />
                    </motion.button>
                    
                    {event.meetLink && (
                      <motion.a
                        href={event.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Join
                      </motion.a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}