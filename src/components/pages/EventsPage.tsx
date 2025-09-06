import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  Plus,
  X,
  Video,
  Star,
  ExternalLink
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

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
  date: string;
  time: string;
  duration: number;
  skills: string[];
  attendees: number;
  maxAttendees: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'Workshop' | 'Webinar' | 'Study Group' | 'Hackathon';
  location: 'Virtual' | 'In-Person';
  meetingLink?: string;
  host: {
    name: string;
    avatar: string;
    rating: number;
  };
}

interface EventsPageProps {
  user: User;
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'React Hooks Deep Dive',
    description: 'Master useState, useEffect, and custom hooks with practical examples and exercises.',
    date: '2025-09-10',
    time: '14:00',
    duration: 90,
    skills: ['React', 'Hooks', 'JavaScript'],
    attendees: 25,
    maxAttendees: 30,
    level: 'Intermediate',
    type: 'Workshop',
    location: 'Virtual',
    meetingLink: 'https://meet.google.com/react-hooks-workshop',
    host: {
      name: 'Sarah Kim',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=50&h=50&fit=crop&crop=face',
      rating: 4.9
    }
  },
  {
    id: '2',
    title: 'Python for Data Science',
    description: 'Introduction to pandas, numpy, and matplotlib for data analysis and visualization.',
    date: '2025-09-15',
    time: '18:00',
    duration: 120,
    skills: ['Python', 'Data Science', 'Pandas'],
    attendees: 18,
    maxAttendees: 25,
    level: 'Beginner',
    type: 'Webinar',
    location: 'Virtual',
    meetingLink: 'https://zoom.us/j/python-data-science',
    host: {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
      rating: 4.8
    }
  },
  {
    id: '3',
    title: 'UI/UX Design Thinking Workshop',
    description: 'Learn design thinking methodology and create user-centered design solutions.',
    date: '2025-09-20',
    time: '10:00',
    duration: 180,
    skills: ['UI/UX', 'Design Thinking', 'Figma'],
    attendees: 12,
    maxAttendees: 15,
    level: 'Intermediate',
    type: 'Workshop',
    location: 'Virtual',
    meetingLink: 'https://meet.google.com/ux-design-workshop',
    host: {
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=50&h=50&fit=crop&crop=face',
      rating: 4.9
    }
  },
  {
    id: '4',
    title: 'Machine Learning Hackathon',
    description: '24-hour hackathon focusing on building ML models to solve real-world problems.',
    date: '2025-09-25',
    time: '09:00',
    duration: 1440,
    skills: ['Machine Learning', 'Python', 'TensorFlow'],
    attendees: 8,
    maxAttendees: 20,
    level: 'Advanced',
    type: 'Hackathon',
    location: 'Virtual',
    meetingLink: 'https://discord.gg/ml-hackathon',
    host: {
      name: 'David Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      rating: 4.7
    }
  }
];

export default function EventsPage({ user }: EventsPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: '',
    skills: '',
    maxAttendees: '',
    level: 'Beginner' as Event['level'],
    type: 'Workshop' as Event['type'],
    location: 'Virtual' as Event['location'],
    meetingLink: ''
  });

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Previous month's trailing days
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = new Date(year, month, -i);
      days.push({
        date: day,
        isCurrentMonth: false,
        events: []
      });
    }
    
    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toISOString().split('T')[0];
      const dayEvents = events.filter(event => event.date === dateString);
      
      days.push({
        date,
        isCurrentMonth: true,
        events: dayEvents
      });
    }
    
    return days;
  };

  const handleDateClick = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    const dateEvents = events.filter(event => event.date === dateString);
    
    if (dateEvents.length > 0) {
      setSelectedEvent(dateEvents[0]); // Show first event for now
    }
    setSelectedDate(dateString);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    
    const event: Event = {
      id: Date.now().toString(),
      title: newEvent.title,
      description: newEvent.description,
      date: newEvent.date,
      time: newEvent.time,
      duration: parseInt(newEvent.duration),
      skills: newEvent.skills.split(',').map(s => s.trim()),
      attendees: 1,
      maxAttendees: parseInt(newEvent.maxAttendees),
      level: newEvent.level,
      type: newEvent.type,
      location: newEvent.location,
      meetingLink: newEvent.meetingLink,
      host: {
        name: user.name,
        avatar: user.avatar,
        rating: 4.5
      }
    };

    setEvents(prev => [...prev, event]);
    setShowCreateModal(false);
    setNewEvent({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: '',
      skills: '',
      maxAttendees: '',
      level: 'Beginner',
      type: 'Workshop',
      location: 'Virtual',
      meetingLink: ''
    });
  };

  const formatTime = (time24: string) => {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const formatDuration = (minutes: number) => {
    if (minutes >= 1440) return `${Math.floor(minutes / 1440)} day${Math.floor(minutes / 1440) > 1 ? 's' : ''}`;
    if (minutes >= 60) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="size-full bg-background overflow-y-auto scrollbar-hide">
      <div className="p-4 space-y-6 max-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-card-foreground">Events</h1>
            <p className="text-muted-foreground">Discover and join skill-building events</p>
          </div>
          
          <motion.button
            onClick={() => setShowCreateModal(true)}
            className="p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus size={20} />
          </motion.button>
        </div>

        {/* Calendar */}
        <div className="bg-card rounded-xl border border-border p-6 max-h-96 overflow-y-auto scrollbar-hide">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-card-foreground">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
              >
                ←
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(new Date())}
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
              >
                →
              </Button>
            </div>
          </div>

          {/* Week Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map(day => (
              <div key={day} className="p-2 text-center text-sm text-muted-foreground">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => (
              <motion.button
                key={index}
                onClick={() => handleDateClick(day.date)}
                className={`p-2 rounded-lg text-sm transition-all relative ${
                  day.isCurrentMonth
                    ? 'text-card-foreground hover:bg-accent'
                    : 'text-muted-foreground/50'
                } ${
                  day.date.toDateString() === new Date().toDateString()
                    ? 'bg-primary text-primary-foreground'
                    : ''
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {day.date.getDate()}
                {day.events.length > 0 && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                    {day.events.slice(0, 3).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-1 bg-primary rounded-full"
                      />
                    ))}
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-hide">
          <h3 className="text-lg text-card-foreground sticky top-0 bg-background z-10 py-2">Upcoming Events</h3>
          <div className="space-y-4">
            {events.map((event) => (
              <motion.div
                key={event.id}
                className="bg-card rounded-xl border border-border p-4 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-card-foreground mb-1">{event.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                  <Badge 
                    variant="secondary"
                    className={`ml-2 ${
                      event.level === 'Beginner' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                      event.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}
                  >
                    {event.level}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <CalendarIcon size={14} />
                    {new Date(event.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {formatTime(event.time)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {event.attendees}/{event.maxAttendees}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {event.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {event.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{event.skills.length - 3}
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-card-foreground">{selectedEvent.title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedEvent(null)}
              >
                <X size={18} />
              </Button>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {selectedEvent.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon size={16} className="text-primary" />
                  <span className="text-card-foreground">
                    {new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Clock size={16} className="text-primary" />
                  <span className="text-card-foreground">
                    {formatTime(selectedEvent.time)} ({formatDuration(selectedEvent.duration)})
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-primary" />
                  <span className="text-card-foreground">{selectedEvent.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Users size={16} className="text-primary" />
                  <span className="text-card-foreground">
                    {selectedEvent.attendees}/{selectedEvent.maxAttendees} attendees
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-card-foreground mb-2">Skills Covered:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <img
                  src={selectedEvent.host.avatar}
                  alt={selectedEvent.host.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="text-card-foreground">Host: {selectedEvent.host.name}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star size={12} className="text-yellow-500 fill-current" />
                    {selectedEvent.host.rating} rating
                  </div>
                </div>
              </div>

              {selectedEvent.meetingLink && (
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <h4 className="text-primary mb-2 flex items-center gap-2">
                    <Video size={16} />
                    Meeting Link
                  </h4>
                  <a
                    href={selectedEvent.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline break-all flex items-center gap-1"
                  >
                    Join Meeting <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>

            <div className="flex gap-2 mt-6">
              <Button
                className="flex-1"
                disabled={selectedEvent.attendees >= selectedEvent.maxAttendees}
              >
                <Users size={16} className="mr-2" />
                {selectedEvent.attendees >= selectedEvent.maxAttendees ? 'Event Full' : 'Join Event'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-card-foreground">Create New Event</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateModal(false)}
              >
                <X size={18} />
              </Button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div>
                <label className="block text-sm text-card-foreground mb-2">Event Title</label>
                <Input
                  value={newEvent.title}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter event title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Description</label>
                <Textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your event"
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Date</label>
                  <Input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-card-foreground mb-2">Time</label>
                  <Input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Duration (minutes)</label>
                  <Input
                    type="number"
                    value={newEvent.duration}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="60"
                    min="15"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-card-foreground mb-2">Max Attendees</label>
                  <Input
                    type="number"
                    value={newEvent.maxAttendees}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, maxAttendees: e.target.value }))}
                    placeholder="20"
                    min="2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Skills (comma separated)</label>
                <Input
                  value={newEvent.skills}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, skills: e.target.value }))}
                  placeholder="React, JavaScript, CSS"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Level</label>
                  <Select value={newEvent.level} onValueChange={(value: Event['level']) => setNewEvent(prev => ({ ...prev, level: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm text-card-foreground mb-2">Type</label>
                  <Select value={newEvent.type} onValueChange={(value: Event['type']) => setNewEvent(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Workshop">Workshop</SelectItem>
                      <SelectItem value="Webinar">Webinar</SelectItem>
                      <SelectItem value="Study Group">Study Group</SelectItem>
                      <SelectItem value="Hackathon">Hackathon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Location</label>
                <Select value={newEvent.location} onValueChange={(value: Event['location']) => setNewEvent(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Virtual">Virtual</SelectItem>
                    <SelectItem value="In-Person">In-Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Meeting Link</label>
                <Input
                  type="url"
                  value={newEvent.meetingLink}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, meetingLink: e.target.value }))}
                  placeholder="https://meet.google.com/..."
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                >
                  Create Event
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}