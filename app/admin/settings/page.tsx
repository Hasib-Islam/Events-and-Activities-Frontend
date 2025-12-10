'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Settings,
  Save,
  Bell,
  Shield,
  Globe,
  Mail,
  Lock,
  AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    siteName: 'EventHub',
    siteDescription: 'Connect Through Experiences',
    adminEmail: 'admin@eventhub.com',
    supportEmail: 'support@eventhub.com',
    maxFileSize: 5,
    enableRegistration: true,
    enableReviews: true,
    maintenanceMode: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSaveSettings = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute requiredRole="ADMIN">
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Platform Settings
            </h1>
            <p className="text-gray-400">
              Configure platform settings and preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">
                    General Settings
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <Input
                      label="Site Name"
                      name="siteName"
                      value={formData.siteName}
                      onChange={handleInputChange}
                      leftIcon={<Globe className="w-4 h-4" />}
                    />
                  </div>

                  <div>
                    <Input
                      label="Site Description"
                      name="siteDescription"
                      value={formData.siteDescription}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        label="Admin Email"
                        name="adminEmail"
                        type="email"
                        value={formData.adminEmail}
                        onChange={handleInputChange}
                        leftIcon={<Mail className="w-4 h-4" />}
                      />
                    </div>
                    <div>
                      <Input
                        label="Support Email"
                        name="supportEmail"
                        type="email"
                        value={formData.supportEmail}
                        onChange={handleInputChange}
                        leftIcon={<Mail className="w-4 h-4" />}
                      />
                    </div>
                  </div>

                  <div>
                    <Input
                      label="Max File Size (MB)"
                      name="maxFileSize"
                      type="number"
                      value={formData.maxFileSize}
                      onChange={handleInputChange}
                      leftIcon={<AlertCircle className="w-4 h-4" />}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Bell className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">
                    Feature Toggles
                  </h2>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: 'Enable User Registration',
                      name: 'enableRegistration',
                    },
                    {
                      label: 'Enable Reviews & Ratings',
                      name: 'enableReviews',
                    },
                    {
                      label: 'Maintenance Mode',
                      name: 'maintenanceMode',
                      warning: true,
                    },
                  ].map((feature) => (
                    <div
                      key={feature.name}
                      className="flex items-center justify-between p-4 rounded-lg bg-dark-700/30"
                    >
                      <div>
                        <p className="font-medium text-white">
                          {feature.label}
                        </p>
                        {feature.warning && (
                          <p className="text-sm text-yellow-500 mt-1">
                            Site will be temporarily unavailable
                          </p>
                        )}
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name={feature.name}
                          checked={
                            formData[
                              feature.name as keyof typeof formData
                            ] as boolean
                          }
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">Security</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <Input
                      label="Current Password"
                      type="password"
                      leftIcon={<Lock className="w-4 h-4" />}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <Input
                      label="New Password"
                      type="password"
                      leftIcon={<Lock className="w-4 h-4" />}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <Input
                      label="Confirm Password"
                      type="password"
                      leftIcon={<Lock className="w-4 h-4" />}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <div className="flex items-center gap-2 text-yellow-400 mb-2">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-medium">Important</span>
                    </div>
                    <p className="text-sm text-gray-400">
                      Changes to these settings affect the entire platform.
                      Please review carefully before saving.
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    onClick={handleSaveSettings}
                    loading={loading}
                    className="w-full"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Save All Settings
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
