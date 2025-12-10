/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { eventAPI } from '@/lib/api';
import {
  Calendar,
  DollarSign,
  Plus,
  TrendingUp,
  Users,
  AlertCircle,
  Edit,
  Trash2,
  Eye,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface HostDashboardProps {
  userId: string;
}

export default function HostDashboard({ userId }: HostDashboardProps) {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHostEvents();
  }, [userId]);

  const fetchHostEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getEvents({ hostId: userId });
      if (response.data.success && response.data.data?.events) {
        setEvents(response.data.data.events);
      }
    } catch (error) {
      console.error('Failed to fetch events:', error);
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const response = await eventAPI.deleteEvent(eventId);
      if (response.data.success) {
        setEvents(events.filter((event) => event.id !== eventId));
        toast.success('Event deleted successfully');
      }
    } catch (error: any) {
      console.error('Failed to delete event:', error);
      toast.error(error.response?.data?.message || 'Failed to delete event');
    }
  };

  const stats = {
    totalEvents: events.length,
    totalRevenue: events.reduce(
      (sum, e) => sum + e.price * (e.currentParticipants || 0),
      0
    ),
    totalParticipants: events.reduce(
      (sum, e) => sum + (e.currentParticipants || 0),
      0
    ),
    upcomingCount: events.filter(
      (e) => new Date(e.date) > new Date() && e.status === 'OPEN'
    ).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-40">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-2xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Host Dashboard
            </h1>
            <p className="text-gray-400">
              Manage your events and track performance
            </p>
          </div>
          <Link href="/events/create">
            <Button variant="primary" className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Create New Event
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-dark rounded-xl p-6 border border-dark-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400">Total Events</h3>
            <Calendar className="w-5 h-5 text-primary-400" />
          </div>
          <p className="text-3xl font-bold text-white">{stats.totalEvents}</p>
        </div>

        <div className="glass-dark rounded-xl p-6 border border-dark-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400">Total Revenue</h3>
            <DollarSign className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">
            ${stats.totalRevenue.toFixed(2)}
          </p>
        </div>

        <div className="glass-dark rounded-xl p-6 border border-dark-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400">Participants</h3>
            <Users className="w-5 h-5 text-cyan-400" />
          </div>
          <p className="text-3xl font-bold text-white">
            {stats.totalParticipants}
          </p>
        </div>

        <div className="glass-dark rounded-xl p-6 border border-dark-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400">Upcoming</h3>
            <TrendingUp className="w-5 h-5 text-accent-400" />
          </div>
          <p className="text-3xl font-bold text-white">{stats.upcomingCount}</p>
        </div>
      </div>

      {events.length > 0 ? (
        <div className="glass-dark rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6">Your Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="group rounded-xl overflow-hidden bg-dark-800/50 border border-dark-700 hover:border-primary-500/50 transition-all"
              >
                <Link href={`/events/${event.id}`}>
                  <div className="aspect-video bg-dark-900 relative overflow-hidden">
                    <ImageWithFallback
                      src={event.image || '/default-event.jpg'}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={false}
                    />
                    <div className="absolute top-2 right-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          event.status === 'OPEN'
                            ? 'bg-green-500/20 text-green-400'
                            : event.status === 'FULL'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : event.status === 'CANCELLED'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-4">
                  <Link href={`/events/${event.id}`}>
                    <h3 className="font-semibold text-white group-hover:text-primary-400 truncate">
                      {event.title}
                    </h3>
                  </Link>
                  <div className="space-y-2 mt-3 text-sm text-gray-400">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                    <p className="truncate">{event.location}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Participants</p>
                      <p className="font-bold text-white">
                        {event.currentParticipants || 0}/{event.maxParticipants}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary-400">
                        ${event.price?.toFixed(2) || '0.00'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link href={`/events/${event.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href={`/events/edit/${event.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteEvent(event.id)}
                      className="flex-1 text-red-400 hover:text-red-300 hover:border-red-500/50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-dark rounded-2xl p-12 text-center">
          <AlertCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            No events created yet
          </h3>
          <p className="text-gray-400 mb-6">
            Start by creating your first event to begin hosting
          </p>
          <Link href="/events/create">
            <Button variant="primary" className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Create Your First Event
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
