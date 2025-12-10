/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';
import { adminAPI } from '@/lib/api';
import { CheckCircle, Edit, Mail, Search, User, XCircle } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'HOST' | 'ADMIN';
  avatar?: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt: string;
  _count?: {
    hostedEvents: number;
    bookings: number;
    reviews: number;
  };
}

export default function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getUsers();
      if (response.data.success && response.data.data?.users) {
        const adminUsers: AdminUser[] = response.data.data.users.map(
          (user: any) => ({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            avatar: user.avatar,
            isActive: user.isActive,
            isVerified: user.isVerified,
            createdAt: user.createdAt,
            _count: user._count,
          })
        );
        setUsers(adminUsers);
      }
    } catch (error: any) {
      console.error('Failed to fetch users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      const response = await adminAPI.updateUserStatus(userId, {
        isActive: !currentStatus,
      });
      if (response.data.success) {
        setUsers(
          users.map((u) =>
            u.id === userId ? { ...u, isActive: !currentStatus } : u
          )
        );
        toast.success(
          `User ${!currentStatus ? 'activated' : 'deactivated'} successfully`
        );
      }
    } catch (error: any) {
      console.error('Failed to update user status:', error);
      toast.error(error.response?.data?.message || 'Failed to update user');
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && user.isActive) ||
      (statusFilter === 'inactive' && !user.isActive);

    return matchesSearch && matchesRole && matchesStatus;
  });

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
              User Management
            </h1>
            <p className="text-gray-400">Manage all users on the platform</p>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  leftIcon={<Search className="w-5 h-5" />}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Role
                </label>
                <select
                  className="w-full rounded-xl border bg-dark-800/50 border-dark-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="all">All Roles</option>
                  <option value="USER">User</option>
                  <option value="HOST">Host</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Status
                </label>
                <select
                  className="w-full rounded-xl border bg-dark-800/50 border-dark-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-700">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      Verified
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      Joined
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-dark-800 hover:bg-dark-800/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500">
                            {user.avatar ? (
                              <Image
                                src={user.avatar}
                                alt={user.name}
                                fill
                                className="object-cover"
                                sizes="40px"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <User className="w-6 h-6 text-white" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              {user.name}
                            </p>
                            <p className="text-sm text-gray-400 flex items-center gap-1">
                              <Mail className="w-4 h-4" />
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            user.role === 'ADMIN'
                              ? 'bg-purple-500/20 text-purple-400'
                              : user.role === 'HOST'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-green-500/20 text-green-400'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {user.isActive ? (
                            <>
                              <CheckCircle className="w-5 h-5 text-green-500" />
                              <span className="text-green-500">Active</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-red-500" />
                              <span className="text-red-500">Inactive</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {user.isVerified ? (
                          <span className="text-green-500 font-medium">
                            ✓ Verified
                          </span>
                        ) : (
                          <span className="text-yellow-500">Pending</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              toggleUserStatus(user.id, user.isActive)
                            }
                          >
                            {user.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <User className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No users found</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <p className="text-gray-400 mb-2">Total Users</p>
              <p className="text-2xl font-bold text-white">{users.length}</p>
            </div>
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <p className="text-gray-400 mb-2">Active Users</p>
              <p className="text-2xl font-bold text-white">
                {users.filter((u) => u.isActive).length}
              </p>
            </div>
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <p className="text-gray-400 mb-2">Hosts</p>
              <p className="text-2xl font-bold text-white">
                {users.filter((u) => u.role === 'HOST').length}
              </p>
            </div>
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <p className="text-gray-400 mb-2">Admins</p>
              <p className="text-2xl font-bold text-white">
                {users.filter((u) => u.role === 'ADMIN').length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
