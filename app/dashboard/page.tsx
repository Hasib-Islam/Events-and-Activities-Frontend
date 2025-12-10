'use client';

import AdminDashboard from '@/components/dashboard/AdminDashboard';
import HostDashboard from '@/components/dashboard/HostDashboard';
import UserDashboard from '@/components/dashboard/UserDashboard';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '../components/auth/ProtectedRoute';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute requiredRole={user?.role}>
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-400">
              {user?.role === 'USER' &&
                'Check out your upcoming events and activities'}
              {user?.role === 'HOST' &&
                'Manage your events and track your earnings'}
              {user?.role === 'ADMIN' &&
                'Manage the platform and monitor activity'}
            </p>
          </div>

          <div className="mt-8">
            {user?.role === 'USER' && <UserDashboard userId={user.id} />}
            {user?.role === 'HOST' && <HostDashboard userId={user.id} />}
            {user?.role === 'ADMIN' && <AdminDashboard />}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
