/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { adminAPI } from '@/lib/api';
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Activity,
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

export default function AdminStatsPage() {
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
      toast.error('Failed to load statistics');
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
            <h1 className="text-3xl font-bold text-white mb-2">
              Platform Statistics
            </h1>
            <p className="text-gray-400">
              Detailed analytics and platform insights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Users</h3>
                <Users className="w-6 h-6 text-primary-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalUsers || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Active Events</h3>
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalEvents || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Bookings</h3>
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                {stats?.totalBookings || 0}
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400">Total Revenue</h3>
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
              <p className="text-3xl font-bold text-white">
                ${stats?.totalRevenue?.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6">
                <TrendingUp className="inline w-5 h-5 mr-2" />
                Platform Growth
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: 'Monthly Active Users',
                    value: '1,234',
                    growth: '+12%',
                  },
                  { label: 'New Registrations', value: '234', growth: '+8%' },
                  { label: 'Events Created', value: '56', growth: '+15%' },
                  { label: 'Booking Rate', value: '78%', growth: '+5%' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 rounded-lg bg-dark-700/30"
                  >
                    <span className="text-gray-400">{item.label}</span>
                    <div className="text-right">
                      <p className="text-white font-semibold">{item.value}</p>
                      <p className="text-sm text-green-500">{item.growth}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6">
                <Activity className="inline w-5 h-5 mr-2" />
                Activity Overview
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Event Completion Rate</span>
                    <span className="text-green-500">92%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                      style={{ width: '92%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">User Satisfaction</span>
                    <span className="text-blue-500">4.8/5</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      style={{ width: '96%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Repeat Booking Rate</span>
                    <span className="text-purple-500">65%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      style={{ width: '65%' }}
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
