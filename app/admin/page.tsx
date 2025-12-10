/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { adminAPI } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import {
  Users,
  Calendar,
  BarChart3,
  DollarSign,
  TrendingUp,
  Activity,
  ArrowRight,
  Shield,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface PlatformStats {
  totalUsers: number;
  totalHosts: number;
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  recentEvents: any[];
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getStats();
      if (response.data.success && response.data.data?.stats) {
        setStats(response.data.data.stats);
      }
    } catch (error: any) {
      console.error('Failed to fetch stats:', error);
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute requiredRole="ADMIN">
        <div className="min-h-screen bg-dark-950 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requiredRole="ADMIN">
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-gray-400">
                  Welcome back,{' '}
                  <span className="text-primary-400">{user?.name}</span>.
                  Here&apos;s what&apos;s happening with your platform.
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border border-primary-500/30">
                <Shield className="w-5 h-5 text-primary-400" />
                <span className="text-sm font-medium text-primary-300">
                  ADMIN
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-2xl p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Users</h3>
                <Users className="w-6 h-6 text-primary-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalUsers || 0}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                <span className="text-green-500">+12%</span> from last month
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Events</h3>
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalEvents || 0}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                <span className="text-green-500">+8%</span> from last month
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Bookings</h3>
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalBookings || 0}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                <span className="text-green-500">+15%</span> from last month
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Revenue</h3>
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                ${stats?.totalRevenue?.toFixed(2) || '0.00'}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                <span className="text-green-500">+22%</span> from last month
              </p>
            </div>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-white mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start h-12">
                  <Users className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">Manage Users</p>
                    <p className="text-xs text-gray-500">
                      View and manage all users
                    </p>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/events">
                <Button variant="outline" className="w-full justify-start h-12">
                  <Calendar className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">Manage Events</p>
                    <p className="text-xs text-gray-500">
                      View and moderate events
                    </p>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/reports">
                <Button variant="outline" className="w-full justify-start h-12">
                  <BarChart3 className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">View Reports</p>
                    <p className="text-xs text-gray-500">
                      Analytics and insights
                    </p>
                  </div>
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  Recent Events
                </h2>
                <Link href="/admin/events">
                  <Button variant="ghost" size="sm">
                    View All
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {stats?.recentEvents?.slice(0, 5).map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-4 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          by {event.host?.name || 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {new Date(event.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
                {(!stats?.recentEvents || stats.recentEvents.length === 0) && (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">No recent events</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  Platform Health
                </h2>
                <Activity className="w-6 h-6 text-primary-400" />
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Server Uptime</span>
                    <span className="text-green-500 font-medium">99.9%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                      style={{ width: '99.9%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Response Time</span>
                    <span className="text-green-500 font-medium">124ms</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      style={{ width: '90%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Error Rate</span>
                    <span className="text-green-500 font-medium">0.2%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                      style={{ width: '2%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
