'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { eventAPI } from '@/lib/api';
import type { Event } from '@/lib/types';
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Star,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    dateFrom: '',
    dateTo: '',
  });

  const categories = [
    'Music & Concerts',
    'Sports & Fitness',
    'Arts & Culture',
    'Food & Drink',
    'Technology',
    'Business & Networking',
    'Health & Wellness',
    'Travel & Outdoor',
    'Education & Workshops',
    'Games & Entertainment',
    'Community & Social',
  ];

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getEvents(filters);
      setEvents(response.data?.data?.events || []);
    } catch (error) {
      console.error('Failed to fetch events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEvents();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN':
        return 'bg-green-500/20 text-green-400';
      case 'FULL':
        return 'bg-red-500/20 text-red-400';
      case 'CANCELLED':
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-blue-500/20 text-blue-400';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            <span className="text-gradient">Discover Amazing</span>{' '}
            <span className="text-white">Events</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Find events that match your interests and connect with like-minded
            people
          </p>
        </div>

        <div className="glass-dark rounded-2xl p-6 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search events by title, description, or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) =>
                    setFilters({ ...filters, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-dark-700 bg-dark-800/50 px-4 py-3 text-white"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Location
                </label>
                <Input
                  type="text"
                  placeholder="City or area"
                  value={filters.location}
                  onChange={(e) =>
                    setFilters({ ...filters, location: e.target.value })
                  }
                  leftIcon={<MapPin className="w-5 h-5" />}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  From Date
                </label>
                <Input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) =>
                    setFilters({ ...filters, dateFrom: e.target.value })
                  }
                  leftIcon={<Calendar className="w-5 h-5" />}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  To Date
                </label>
                <Input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) =>
                    setFilters({ ...filters, dateTo: e.target.value })
                  }
                  leftIcon={<Calendar className="w-5 h-5" />}
                />
              </div>
            </div>

            <div className="flex justify-between items-center">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setFilters({
                    category: '',
                    location: '',
                    dateFrom: '',
                    dateTo: '',
                  })
                }
              >
                Clear Filters
              </Button>
              <Button type="submit" leftIcon={<Filter className="w-5 h-5" />}>
                Apply Filters
              </Button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            <p className="mt-4 text-gray-400">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 glass-dark rounded-2xl">
            <Calendar className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-2">
              No events found
            </h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your filters or check back later
            </p>
            <Link href="/events/create">
              <Button variant="primary">Create First Event</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={`/events/${event.id}`}>
                  <div className="glass-dark rounded-2xl overflow-hidden h-full border border-dark-700 hover:border-primary-500/50 transition-all duration-300">
                    <div className="relative h-48 overflow-hidden">
                      {event.image ? (
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
                          <Calendar className="w-16 h-16 text-primary-400" />
                        </div>
                      )}
                      <div className="absolute top-4 right-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            event.status
                          )}`}
                        >
                          {event.status}
                        </span>
                      </div>
                      {event.price > 0 && (
                        <div className="absolute top-4 left-4 bg-dark-900/90 backdrop-blur-sm px-3 py-1 rounded-full">
                          <span className="text-sm font-semibold text-white flex items-center gap-1">
                            <DollarSign className="w-4 h-4" /> {event.price}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors line-clamp-1">
                          {event.title}
                        </h3>
                      </div>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {event.description}
                      </p>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-300">
                            {formatDate(event.date)}
                          </span>
                          <Clock className="w-4 h-4 text-gray-500 ml-2" />
                          <span className="text-gray-300">{event.time}</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-300">
                            {event.location}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-dark-700">
                          <div className="flex items-center gap-2">
                            {event.host?.avatar ? (
                              <div className="relative w-8 h-8">
                                <Image
                                  src={event.host.avatar}
                                  alt={event.host.name}
                                  fill
                                  className="rounded-full object-cover"
                                  sizes="32px"
                                />
                              </div>
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                                <span className="text-xs font-bold text-white">
                                  {event.host?.name?.charAt(0) || 'H'}
                                </span>
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-medium text-white">
                                {event.host?.name || 'Host'}
                              </p>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                <span className="text-xs text-gray-400">
                                  {event.host?.rating?.toFixed(1) || 'N/A'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-300">
                              {event.currentParticipants}/
                              {event.maxParticipants}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <div className="glass-dark rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              Want to host your own event?
            </h2>
            <p className="text-gray-400 mb-6">
              Share your passion with others and create unforgettable
              experiences
            </p>
            <Link href="/events/create">
              <Button variant="gradient" size="lg">
                Create Your First Event
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
