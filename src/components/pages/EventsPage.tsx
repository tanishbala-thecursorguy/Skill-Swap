import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus,
  ChevronLeft, 
  ChevronRight,
  ExternalLink,
  Award,
  BookOpen,
  Zap
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { generateMockEvents, MockEvent } from '../mockData';
import { formatISTTime, formatISTDate, isSameDayIST, getCurrentIST } from '../../utils/timeUtils';

export default function EventsPage() {
  const [events, setEvents] = useState<MockEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setEvents(generateMockEvents(20));
      setLoading(false);
    }, 1000);
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    if (!events || events.length === 0) return [];
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return isSameDayIST(eventDate, date);
    });
  };

  const getUpcomingEvents = () => {
    if (!events || events.length === 0) return [];
    const today = getCurrentIST();
    return events
      .filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5);
  };

  const formatDate = (date: Date) => {
    return formatISTDate(date);
  };

  const formatTime = (time: string) => {
    const timeDate = new Date(`2000-01-01T${time}`);
    return formatISTTime(timeDate, { showSeconds: false, format: '12h' });
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'workshop': return <BookOpen className="w-4 h-4 text-blue-600" />;
      case 'conference': return <Users className="w-4 h-4 text-purple-600" />;
      case 'meetup': return <Award className="w-4 h-4 text-green-600" />;
      case 'webinar': return <Zap className="w-4 h-4 text-orange-600" />;
      default: return <Calendar className="w-4 h-4 text-gray-600" />;
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'workshop': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'conference': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'meetup': return 'bg-green-50 text-green-700 border-green-200';
      case 'webinar': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-orange-100 text-orange-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const days = getDaysInMonth(currentMonth);
  const upcomingEvents = getUpcomingEvents();

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
              <h1 className="text-2xl font-bold text-gray-900">Events & Learning</h1>
              <p className="text-gray-600 mt-1">Discover and join educational events</p>
            </div>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Create Event</span>
            </Button>
          </div>
        </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Calendar Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
                  <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                      onClick={() => navigateMonth('prev')}
                      className="p-2"
              >
                      <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                      onClick={() => navigateMonth('next')}
                      className="p-2"
                    >
                      <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            </div>
          </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Days of week */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, index) => {
                    if (!day) {
                      return <div key={index} className="h-12" />;
                    }

                    const dayEvents = getEventsForDate(day);
                    const isSelected = isSameDayIST(selectedDate, day);
                    const isToday = isSameDayIST(day, getCurrentIST());

                    return (
              <motion.button
                        key={day.getTime()}
                        onClick={() => setSelectedDate(day)}
                        className={`h-12 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                          isSelected
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                            : isToday
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'text-gray-700 hover:bg-gray-100'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                        <span>{day.getDate()}</span>
                        {dayEvents.length > 0 && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-0.5">
                            {dayEvents.slice(0, 3).map((_, eventIndex) => (
                              <div
                                key={eventIndex}
                                className={`w-1 h-1 rounded-full ${
                                  isSelected ? 'bg-white' : 'bg-blue-500'
                                }`}
                      />
                    ))}
                            {dayEvents.length > 3 && (
                              <div className={`w-1 h-1 rounded-full ${
                                isSelected ? 'bg-white' : 'bg-gray-400'
                              }`} />
                            )}
                  </div>
                )}
              </motion.button>
                    );
                  })}
                </div>
          </div>
        </div>

            {/* Events for Selected Date */}
            {selectedDate && (
              <div className="mt-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Events on {formatDate(selectedDate)}
                    </h3>
                  </div>
                  <div className="p-6">
                    {getEventsForDate(selectedDate).length > 0 ? (
          <div className="space-y-4">
                        {getEventsForDate(selectedDate).map((event) => (
              <motion.div
                key={event.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start justify-between">
                  <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                                  <Badge className={`text-xs px-2 py-1 rounded-full border ${getEventTypeColor(event.type)}`}>
                                    <div className="flex items-center space-x-1">
                                      {getEventTypeIcon(event.type)}
                                      <span className="capitalize">{event.type}</span>
                  </div>
                  </Badge>
                </div>
                                <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <div className="flex items-center space-x-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{formatTime(event.time)}</span>
                </div>
                                  <div className="flex items-center space-x-1">
                                    <MapPin className="w-4 h-4" />
                                    <span>{event.location}</span>
                </div>
                                  <div className="flex items-center space-x-1">
                                    <Users className="w-4 h-4" />
                                    <span>{event.attendees} attendees</span>
          </div>
        </div>
      </div>
                              <div className="flex flex-col items-end space-y-2">
                                <Badge className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(event.difficulty)}`}>
                                  {event.difficulty.charAt(0).toUpperCase() + event.difficulty.slice(1)}
                                </Badge>
              <Button
                size="sm"
                                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                                  Register
              </Button>
            </div>
                </div>
                          </motion.div>
                  ))}
                </div>
                    ) : (
                      <div className="text-center py-8">
                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No events scheduled for this date</p>
              </div>
                    )}
                  </div>
                </div>
              </div>
            )}
              </div>

          {/* Upcoming Events Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                            {getEventTypeIcon(event.type)}
            </div>
            </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 text-sm line-clamp-1 mb-1">
                            {event.title}
                          </h4>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                            {event.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              <span>{formatDate(new Date(event.date))}</span>
        </div>
              <Button
                size="sm"
                              variant="outline"
                              className="text-xs px-2 py-1"
              >
                              Register
              </Button>
            </div>
                </div>
                </div>
              </div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-100">
                  <Button variant="outline" className="w-full text-sm">
                    View All Events
                  </Button>
                </div>
              </div>
                </div>
              </div>
        </div>
      </div>
    </div>
  );
}