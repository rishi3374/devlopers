import React, { useEffect, useState } from 'react';
import { Calendar, Plus, Clock, MapPin, Users, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  category: 'meeting' | 'workshop' | 'social' | 'conference' | 'other';
  status: 'upcoming' | 'ongoing' | 'completed';
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Team Standup Meeting',
    description: 'Daily standup to discuss progress and blockers',
    date: new Date(2024, 0, 15),
    time: '09:00',
    location: 'Conference Room A',
    attendees: 8,
    maxAttendees: 10,
    category: 'meeting',
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'React Workshop',
    description: 'Learn advanced React patterns and best practices',
    date: new Date(2024, 0, 18),
    time: '14:00',
    location: 'Training Room',
    attendees: 15,
    maxAttendees: 20,
    category: 'workshop',
    status: 'upcoming'
  },
  {
    id: '3',
    title: 'Company Happy Hour',
    description: 'Monthly team building and networking event',
    date: new Date(2024, 0, 20),
    time: '17:00',
    location: 'Office Lounge',
    attendees: 25,
    maxAttendees: 50,
    category: 'social',
    status: 'upcoming'
  },
  {
    id: '4',
    title: 'Tech Conference 2024',
    description: 'Annual technology conference with industry leaders',
    date: new Date(2024, 0, 25),
    time: '09:00',
    location: 'Convention Center',
    attendees: 150,
    maxAttendees: 200,
    category: 'conference',
    status: 'upcoming'
  }
];

const categoryColors = {
  meeting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
  workshop: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
  social: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
  conference: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
  other: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
};

export const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    maxAttendees: 10,
    category: 'meeting' as Event['category']
  });

  // Load persisted events
  useEffect(() => {
    try {
      const saved = localStorage.getItem('events-storage');
      if (saved) {
        const parsed = JSON.parse(saved) as Event[];
        // Revive Date objects
        const revived = parsed.map(e => ({ ...e, date: new Date(e.date) }));
        setEvents(revived);
      }
    } catch (_) {
      // Ignore parse errors
    }
  }, []);

  // Persist events on change
  useEffect(() => {
    try {
      localStorage.setItem('events-storage', JSON.stringify(events));
    } catch (_) {
      // Ignore quota errors
    }
  }, [events]);

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const filteredEvents = events.filter(event => {
    if (selectedCategory !== 'all' && event.category !== selectedCategory) {
      return false;
    }
    return event.date.getMonth() === currentMonth && event.date.getFullYear() === currentYear;
  });

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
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
    return filteredEvents.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setSelectedDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-primary-800 dark:text-white">Events</h1>
            <p className="text-secondary-600 dark:text-secondary-300">Manage your events and schedule</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Create Event</span>
          </button>
        </div>
      </div>

      {/* Filters and View Toggle */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-secondary-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              <option value="meeting">Meetings</option>
              <option value="workshop">Workshops</option>
              <option value="social">Social</option>
              <option value="conference">Conferences</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setView('calendar')}
            className={`px-3 py-2 rounded-lg transition-colors ${
              view === 'calendar'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700'
            }`}
          >
            <Calendar className="h-5 w-5" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-2 rounded-lg transition-colors ${
              view === 'list'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {view === 'calendar' ? (
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700">
          {/* Calendar Header */}
          <div className="p-6 border-b border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                {monthNames[currentMonth]} {currentYear}
              </h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setSelectedDate(new Date())}
                  className="px-3 py-1 text-sm text-secondary-600 dark:text-secondary-300 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                >
                  Today
                </button>
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-6">
            <div className="grid grid-cols-7 gap-1 mb-4">
              {dayNames.map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-secondary-500 dark:text-secondary-400">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(selectedDate).map((date, index) => {
                if (!date) {
                  return <div key={index} className="h-24"></div>;
                }
                
                const eventsForDate = getEventsForDate(date);
                const isToday = date.toDateString() === new Date().toDateString();
                
                return (
                  <div
                    key={date.toISOString()}
                    className={`h-24 p-1 border border-secondary-200 dark:border-secondary-700 ${
                      isToday ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-50 dark:hover:bg-secondary-700'
                    } transition-colors`}
                  >
                    <div className={`text-sm font-medium mb-1 ${
                      isToday ? 'text-primary-700 dark:text-primary-300' : 'text-secondary-900 dark:text-white'
                    }`}>
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {eventsForDate.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          className={`text-xs px-2 py-1 rounded truncate ${categoryColors[event.category]}`}
                        >
                          {event.title}
                        </div>
                      ))}
                      {eventsForDate.length > 2 && (
                        <div className="text-xs text-secondary-500 dark:text-secondary-400">
                          +{eventsForDate.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEvents.map(event => (
            <div
              key={event.id}
              className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                      {event.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${categoryColors[event.category]}`}>
                      {event.category}
                    </span>
                  </div>
                  <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                    {event.description}
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-secondary-500 dark:text-secondary-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{event.attendees}/{event.maxAttendees}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    Join
                  </button>
                  <button className="px-4 py-2 text-sm border border-secondary-300 dark:border-secondary-600 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-xl bg-white dark:bg-secondary-800 rounded-lg shadow-xl border border-secondary-200 dark:border-secondary-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">Create Event</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-secondary-500 hover:text-secondary-700 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                  placeholder="Event title"
                />
              </div>
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as Event['category'] })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                >
                  <option value="meeting">Meeting</option>
                  <option value="workshop">Workshop</option>
                  <option value="social">Social</option>
                  <option value="conference">Conference</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                  placeholder="Event description"
                />
              </div>
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Time</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                  placeholder="Location"
                />
              </div>
              <div>
                <label className="block text-sm text-secondary-600 dark:text-secondary-300 mb-1">Max Attendees</label>
                <input
                  type="number"
                  min={1}
                  value={form.maxAttendees}
                  onChange={(e) => setForm({ ...form, maxAttendees: parseInt(e.target.value || '1', 10) })}
                  className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end space-x-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!form.title || !form.date || !form.time) return;
                  const newEvent: Event = {
                    id: Date.now().toString(),
                    title: form.title,
                    description: form.description,
                    date: new Date(form.date + 'T' + form.time),
                    time: form.time,
                    location: form.location || 'TBD',
                    attendees: 0,
                    maxAttendees: form.maxAttendees || 10,
                    category: form.category,
                    status: 'upcoming'
                  };
                  setEvents(prev => [...prev, newEvent]);
                  setShowCreateModal(false);
                  setForm({ title: '', description: '', date: '', time: '', location: '', maxAttendees: 10, category: 'meeting' });
                }}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
