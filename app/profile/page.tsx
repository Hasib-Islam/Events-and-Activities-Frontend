/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { userAPI, eventAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import {
  User,
  Mail,
  MapPin,
  Calendar,
  Star,
  Edit2,
  Save,
  X,
  Users,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import ImageWithFallback from '@/components/ui/ImageWithFallback';

interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  interests?: string[];
  location?: string;
  rating: number;
  reviewCount: number;
  isVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UserEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  currentParticipants: number;
  maxParticipants: number;
  price: number;
  hostId: string;
}

export default function ProfilePage() {
  const { user: authUser, updateUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [events, setEvents] = useState<UserEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
    avatar: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!authUser) return;

      try {
        setLoading(true);
        const userResponse = await userAPI.getProfile(authUser.id);

        if (userResponse.data.success && userResponse.data.data?.user) {
          const userData = userResponse.data.data.user;
          setProfile(userData);
          setFormData({
            name: userData.name || '',
            bio: userData.bio || '',
            location: userData.location || '',
            avatar: userData.avatar || '',
          });

          const eventsResponse = await eventAPI.getEvents({
            hostId: authUser.id,
            limit: 100,
          });

          if (eventsResponse.data.success && eventsResponse.data.data?.events) {
            const userEvents = eventsResponse.data.data.events.filter(
              (event: any) => event.hostId === authUser.id
            );
            setEvents(userEvents);
          }
        }
      } catch (error: unknown) {
        console.error('Failed to fetch profile:', error);
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [authUser]);

  const handleSave = async () => {
    if (!profile) return;

    try {
      const response = await userAPI.updateProfile(formData);

      if (response.data.success && response.data.data?.user) {
        setProfile(response.data.data.user);
        updateUser(response.data.data.user);
        setEditing(false);
        toast.success('Profile updated successfully!');
      }
    } catch (error: unknown) {
      console.error('Failed to update profile:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to update profile';
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        bio: profile.bio || '',
        location: profile.location || '',
        avatar: profile.avatar || '',
      });
    }
    setEditing(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="container mx-auto px-4 py-8">
          <div className="relative rounded-2xl overflow-hidden mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/30 to-secondary-900/30"></div>
            <div className="relative p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="relative">
                  <ImageWithFallback
                    src={profile.avatar}
                    alt={profile.name}
                    width={128}
                    height={128}
                    className="rounded-full border-4 border-white/20"
                    fallbackSrc="/default-avatar.png"
                  />
                  {profile.isVerified && (
                    <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-white mb-2">
                        {profile.name}
                      </h1>
                      <div className="flex items-center gap-4 text-gray-300">
                        <div className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          <span>{profile.email}</span>
                        </div>
                        {profile.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{profile.location}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!editing ? (
                        <Button
                          variant="outline"
                          onClick={() => setEditing(true)}
                        >
                          <Edit2 className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                      ) : (
                        <>
                          <Button variant="outline" onClick={handleCancel}>
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                          <Button onClick={handleSave}>
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mb-4">
                    <div className="text-center">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        <span className="text-2xl font-bold text-white">
                          {profile.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">
                        {profile.reviewCount} reviews
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {events.length}
                      </div>
                      <p className="text-sm text-gray-400">Events Hosted</p>
                    </div>

                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {new Date(profile.createdAt).getFullYear()}
                      </div>
                      <p className="text-sm text-gray-400">Member since</p>
                    </div>
                  </div>

                  {profile.bio && (
                    <p className="text-gray-300 max-w-2xl">{profile.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {editing ? (
            /* Edit Form */
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-8">
              <h2 className="text-xl font-semibold text-white mb-6">
                Edit Profile
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Input
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    leftIcon={<User className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <Input
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    leftIcon={<MapPin className="w-4 h-4" />}
                    placeholder="City, Country"
                  />
                </div>

                <div className="md:col-span-2">
                  <Textarea
                    label="Bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </div>

                <div className="md:col-span-2">
                  <Input
                    label="Avatar URL"
                    name="avatar"
                    value={formData.avatar}
                    onChange={handleInputChange}
                    placeholder="https://example.com/avatar.jpg"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Profile Info */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-6">
                  <h2 className="text-xl font-semibold text-white mb-4">
                    About
                  </h2>
                  {profile.bio ? (
                    <p className="text-gray-300 whitespace-pre-line">
                      {profile.bio}
                    </p>
                  ) : (
                    <p className="text-gray-400 italic">No bio provided</p>
                  )}
                </div>

                <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">
                      Recent Events Hosted
                    </h2>
                    <Button variant="ghost" size="sm">
                      View All
                    </Button>
                  </div>

                  {events.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-400">No events hosted yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {events.slice(0, 5).map((event) => (
                        <div
                          key={event.id}
                          className="p-4 bg-dark-700/30 rounded-lg hover:bg-dark-700/50 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-white">
                              {event.title}
                            </h3>
                            <span className="text-sm text-gray-400">
                              {formatDate(event.date)}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {event.currentParticipants}/
                              {event.maxParticipants}
                            </span>
                            <span className="text-primary-400 font-semibold">
                              ${event.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-6 h-6 text-primary-400" />
                    <h3 className="font-semibold text-white">Member Since</h3>
                  </div>
                  <p className="text-gray-300">
                    {formatDate(profile.createdAt)}
                  </p>
                </div>

                {profile.interests && profile.interests.length > 0 && (
                  <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                    <h3 className="font-semibold text-white mb-4">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                  <h3 className="font-semibold text-white mb-4">
                    Activity Stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Events Hosted</span>
                      <span className="text-white font-semibold">
                        {events.length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Total Reviews</span>
                      <span className="text-white font-semibold">
                        {profile.reviewCount}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Rating</span>
                      <span className="text-white font-semibold">
                        {profile.rating.toFixed(1)}/5
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
