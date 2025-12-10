/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';
import { Search, UserCheck, UserPlus, UserX, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface Friend {
  id: string;
  name: string;
  avatar?: string;
  mutualEvents: number;
  status: 'PENDING' | 'ACCEPTED' | 'REQUESTED';
}

export default function FriendSystem() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [friends, setFriends] = useState<Friend[]>([]);
  const [friendRequests, setFriendRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFriends();
    fetchFriendRequests();
  }, [user]);

  const fetchFriends = async () => {
    try {
      const response = await fetch('/api/v1/users/friends', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setFriends(data.data.friends || []);
      }
    } catch (error) {
      console.error('Failed to fetch friends:', error);
    }
  };

  const fetchFriendRequests = async () => {
    try {
      const response = await fetch('/api/v1/users/friend-requests', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setFriendRequests(data.data.requests || []);
      }
    } catch (error) {
      console.error('Failed to fetch friend requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async (userId: string) => {
    try {
      const response = await fetch(`/api/v1/users/${userId}/friend-request`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (response.ok) {
        toast.success('Friend request sent!');
        fetchFriends();
      }
    } catch (error) {
      toast.error('Failed to send friend request');
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    try {
      const response = await fetch(
        `/api/v1/users/friend-requests/${requestId}/accept`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      if (response.ok) {
        toast.success('Friend request accepted!');
        fetchFriends();
        fetchFriendRequests();
      }
    } catch (error) {
      toast.error('Failed to accept friend request');
    }
  };

  const handleRemoveFriend = async (friendId: string) => {
    try {
      const response = await fetch(`/api/v1/users/friends/${friendId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (response.ok) {
        toast.success('Friend removed');
        fetchFriends();
      }
    } catch (error) {
      toast.error('Failed to remove friend');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-dark rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Find Friends</h3>
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-5 h-5" />}
            className="flex-1"
          />
          <Button>
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {friendRequests.length > 0 && (
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">
            Friend Requests ({friendRequests.length})
          </h3>
          <div className="space-y-3">
            {friendRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">
                      {request.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{request.name}</h4>
                    <p className="text-sm text-gray-400">
                      {request.mutualFriends} mutual friends
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleAcceptRequest(request.id)}
                    leftIcon={<UserCheck className="w-4 h-4" />}
                  >
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRemoveFriend(request.id)}
                  >
                    Ignore
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="glass-dark rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">
            Friends ({friends.filter((f) => f.status === 'ACCEPTED').length})
          </h3>
          <Users className="w-5 h-5 text-gray-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="p-4 rounded-xl bg-dark-800/50 border border-dark-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">
                      {friend.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{friend.name}</h4>
                    <p className="text-sm text-gray-400">
                      {friend.mutualEvents} mutual events
                    </p>
                    {friend.status !== 'ACCEPTED' && (
                      <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 mt-1 inline-block">
                        {friend.status === 'PENDING'
                          ? 'Request Pending'
                          : 'Request Sent'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {friend.status === 'ACCEPTED' ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveFriend(friend.id)}
                        leftIcon={<UserX className="w-4 h-4" />}
                      >
                        Remove
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          /* Navigate to chat */
                        }}
                      >
                        Message
                      </Button>
                    </>
                  ) : friend.status === 'PENDING' ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleAcceptRequest(friend.id)}
                      leftIcon={<UserCheck className="w-4 h-4" />}
                    >
                      Accept
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-dark rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">
          Suggested Friends
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">U{i + 1}</span>
              </div>
              <h4 className="font-medium text-white">User {i + 1}</h4>
              <p className="text-sm text-gray-400 mb-3">
                {i + 2} mutual events
              </p>
              <Button
                size="sm"
                variant="outline"
                className="w-full"
                leftIcon={<UserPlus className="w-4 h-4" />}
                onClick={() => handleSendRequest(`suggested-${i}`)}
              >
                Add Friend
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
