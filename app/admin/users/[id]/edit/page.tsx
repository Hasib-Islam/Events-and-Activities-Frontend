/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { adminAPI } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Loader2, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserFormData {
  name: string;
  email: string;
  role: 'USER' | 'HOST' | 'ADMIN';
  isActive: boolean;
  isVerified?: boolean;
}

export interface CheckoutSessionResponse {
  success: boolean;
  data: {
    sessionId: string;
    url?: string;
  };
}

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<UserFormData>({
    name: '',
    email: '',
    role: 'USER',
    isActive: true,
    isVerified: false,
  });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await adminAPI.getUser(params.id as string);
      if (response.data.success && response.data.data?.user) {
        setUser(response.data.data.user);
      }
    } catch (error: any) {
      console.error('Failed to fetch user:', error);
      toast.error('Failed to load user');
      router.push('/admin/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await adminAPI.updateUser(params.id as string, user);
      toast.success('User updated successfully');
      router.push('/admin/dashboard');
    } catch (error: any) {
      console.error('Failed to update user:', error);
      toast.error(error.response?.data?.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Edit User</h1>
          <Button
            variant="outline"
            onClick={() => router.push('/admin/dashboard')}
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 space-y-4">
            <Input
              label="Name"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              required
            />

            <Input
              label="Email"
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Role
              </label>
              <select
                className="w-full rounded-xl border bg-dark-800/50 border-dark-700 px-4 py-3 text-white"
                value={user.role}
                onChange={(e) =>
                  setUser({ ...user, role: e.target.value as any })
                }
              >
                <option value="USER">User</option>
                <option value="HOST">Host</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.isActive}
                  onChange={(e) =>
                    setUser({ ...user, isActive: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <span className="text-gray-300">Active Account</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.isVerified}
                  onChange={(e) =>
                    setUser({ ...user, isVerified: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <span className="text-gray-300">Email Verified</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              loading={saving}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => router.push('/admin/dashboard')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
