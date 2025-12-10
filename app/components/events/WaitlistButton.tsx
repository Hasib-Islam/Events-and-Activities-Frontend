'use client';

import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { Check, Clock } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface WaitlistButtonProps {
  eventId: string;
  isFull: boolean;
  className?: string;
}

export default function WaitlistButton({
  eventId,
  isFull,
  className,
}: WaitlistButtonProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const joinWaitlist = async () => {
    if (!user) {
      toast.error('Please login to join waitlist');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/v1/events/${eventId}/waitlist`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        setJoined(true);
        toast.success('Added to waitlist!');
      } else {
        throw new Error('Failed to join waitlist');
      }
    } catch (error) {
      console.error('Waitlist error:', error);
      toast.error('Failed to join waitlist');
    } finally {
      setLoading(false);
    }
  };

  const leaveWaitlist = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/v1/events/${eventId}/waitlist`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        setJoined(false);
        toast.success('Removed from waitlist');
      }
    } catch (error) {
      console.error('Leave waitlist error:', error);
      toast.error('Failed to leave waitlist');
    } finally {
      setLoading(false);
    }
  };

  if (!isFull) return null;

  return (
    <div className={className}>
      {joined ? (
        <Button
          variant="outline"
          onClick={leaveWaitlist}
          loading={loading}
          className="w-full"
        >
          <Check className="w-4 h-4 mr-2" />
          On Waitlist
        </Button>
      ) : (
        <Button
          variant="secondary"
          onClick={joinWaitlist}
          loading={loading}
          className="w-full"
        >
          <Clock className="w-4 h-4 mr-2" />
          Join Waitlist
        </Button>
      )}
      <p className="text-xs text-gray-500 mt-2 text-center">
        {joined
          ? "You'll be notified if a spot opens up"
          : 'Get notified when spots become available'}
      </p>
    </div>
  );
}
