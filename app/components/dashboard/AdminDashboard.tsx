/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { adminAPI } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface RecentUser {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'HOST' | 'ADMIN';
  avatar?: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt: string;
  _count?: {
    hostedEvents?: number;
    bookings?: number;
    reviews?: number;
  };
}

interface RecentEvent {
  id: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  currentParticipants: number;
  maxParticipants: number;
  status: string;
  price: number;
  host?: {
    id: string;
    name: string;
    email?: string;
  };
}

interface DashboardStats {
  totalUsers?: number;
  totalEvents?: number;
  totalBookings?: number;
  totalRevenue?: number;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({});
  const [users, setUsers] = useState<RecentUser[]>([]);
  const [events, setEvents] = useState<RecentEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, usersRes, eventsRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getUsers({ page: 1, limit: 10 }),
        adminAPI.getEvents({ page: 1, limit: 10 }),
      ]);

      if (statsRes.data.success && statsRes.data.data?.stats) {
        setStats(statsRes.data.data.stats);
      }

      if (usersRes.data.success && usersRes.data.data?.users) {
        const formattedUsers: RecentUser[] = usersRes.data.data.users.map(
          (user: any) => ({
            id: user.id,
            email: user.email || '',
            name: user.name || '',
            role: user.role || 'USER',
            avatar: user.avatar,
            isActive: user.isActive ?? true,
            isVerified: user.isVerified ?? false,
            createdAt: user.createdAt || new Date().toISOString(),
            _count: user._count || {},
          })
        );
        setUsers(formattedUsers);
      }

      if (eventsRes.data.success && eventsRes.data.data?.events) {
        const formattedEvents: RecentEvent[] = eventsRes.data.data.events.map(
          (event: any) => ({
            id: event.id,
            title: event.title || '',
            description: event.description || '',
            image: event.image,
            category: event.category || 'Other',
            currentParticipants: event.currentParticipants || 0,
            maxParticipants: event.maxParticipants || 1,
            status: event.status || 'DRAFT',
            price: event.price || 0,
            host: event.host || { id: '', name: 'Unknown' },
          })
        );
        setEvents(formattedEvents);
      }
    } catch (error: any) {
      console.error('Failed to fetch dashboard data:', error);
      toast.error(
        error.response?.data?.message || 'Failed to load dashboard data'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId: string, isActive: boolean) => {
    try {
      await adminAPI.updateUserStatus(userId, { isActive: !isActive });
      toast.success('User status updated');
      fetchDashboardData();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || 'Failed to update user status'
      );
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (
      !confirm(
        'Are you sure you want to delete this event? This action cannot be undone.'
      )
    )
      return;

    try {
      await adminAPI.deleteEvent(eventId);
      toast.success('Event deleted successfully');
      fetchDashboardData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete event');
    }
  };

  const handleEditUser = (userId: string) => {
    router.push(`/admin/users/${userId}/edit`);
  };

  const handleViewEvent = (eventId: string) => {
    router.push(`/events/${eventId}`);
  };

  const handleEditEvent = (eventId: string) => {
    router.push(`/admin/events/${eventId}/edit`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-400">Manage platform users and events</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Total Users</h3>
              <Users className="w-6 h-6 text-primary-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              {stats.totalUsers || 0}
            </p>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Total Events</h3>
              <Calendar className="w-6 h-6 text-secondary-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              {stats.totalEvents || 0}
            </p>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Revenue</h3>
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              ${stats.totalRevenue?.toFixed(2) || '0.00'}
            </p>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Bookings</h3>
              <TrendingUp className="w-6 h-6 text-accent-400" />
            </div>
            <p className="text-3xl font-bold text-white">
              {stats.totalBookings || 0}
            </p>
          </div>
        </div>

        <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Users</h2>
            <Button
              variant="outline"
              onClick={() => router.push('/admin/users')}
            >
              View All Users
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-700">
                  <th className="text-left py-3 px-4 text-gray-400">User</th>
                  <th className="text-left py-3 px-4 text-gray-400">Role</th>
                  <th className="text-left py-3 px-4 text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400">
                    Verified
                  </th>
                  <th className="text-left py-3 px-4 text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-dark-800 hover:bg-dark-800/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                          <span className="text-white font-bold">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-sm text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          user.role === 'ADMIN'
                            ? 'bg-purple-500/20 text-purple-300'
                            : user.role === 'HOST'
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-gray-500/20 text-gray-300'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          user.isActive
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}
                      >
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {user.isVerified ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleToggleUserStatus(user.id, user.isActive)
                          }
                        >
                          {user.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditUser(user.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Events</h2>
            <Button
              variant="outline"
              onClick={() => router.push('/admin/events')}
            >
              View All Events
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-700">
                  <th className="text-left py-3 px-4 text-gray-400">Event</th>
                  <th className="text-left py-3 px-4 text-gray-400">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 text-gray-400">
                    Participants
                  </th>
                  <th className="text-left py-3 px-4 text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr
                    key={event.id}
                    className="border-b border-dark-800 hover:bg-dark-800/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {event.image ? (
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative">
                            <Image
                              src={event.image}
                              alt={event.title}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-8 h-8 text-primary-400" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-white font-medium truncate">
                            {event.title}
                          </p>
                          <p className="text-sm text-gray-400 truncate">
                            by {event.host?.name || 'Unknown'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-300">{event.category}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-white">
                        {event.currentParticipants}/{event.maxParticipants}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          event.status === 'OPEN'
                            ? 'bg-green-500/20 text-green-300'
                            : event.status === 'FULL'
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : event.status === 'CANCELLED'
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-gray-500/20 text-gray-300'
                        }`}
                      >
                        {event.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewEvent(event.id)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditEvent(event.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-400 hover:text-red-300 hover:border-red-500/50"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
