/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import {
  CheckCircle,
  Calendar,
  Users,
  ArrowRight,
  MapPin,
  Clock,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';

interface SuccessBooking {
  id: string;
  status: string;
  attendees: number;
  totalAmount: number;
  eventId: string;
  createdAt: string;
  updatedAt: string;
  event: {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    image?: string;
    price: number;
  };
}

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<SuccessBooking | null>(null);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const sessionId = searchParams.get('session_id');
    const bookingId = searchParams.get('bookingId');

    if (sessionId) {
      verifyPayment(sessionId);
    } else if (bookingId) {
      fetchBookingFromHistory(bookingId);
    } else {
      toast.error('Invalid payment session');
      router.push('/events');
    }
  }, [user, router, searchParams]);

  const verifyPayment = async (sessionId: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/payments/verify/${sessionId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
          credentials: 'include',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to verify payment');
      }

      const data = await response.json();

      if (data.success && data.data?.booking) {
        const transformedBooking: SuccessBooking = {
          id: data.data.booking.id || '',
          status: data.data.booking.status || 'CONFIRMED',
          attendees: Number(data.data.booking.attendees) || 1,
          totalAmount: Number(data.data.booking.totalAmount) || 0,
          eventId: data.data.booking.eventId || '',
          createdAt: data.data.booking.createdAt || new Date().toISOString(),
          updatedAt: data.data.booking.updatedAt || new Date().toISOString(),
          event: {
            id: data.data.booking.event?.id || '',
            title: data.data.booking.event?.title || 'Event',
            date: data.data.booking.event?.date || new Date().toISOString(),
            time: data.data.booking.event?.time || '00:00',
            location: data.data.booking.event?.location || 'Unknown Location',
            image: data.data.booking.event?.image,
            price: Number(data.data.booking.event?.price) || 0,
          },
        };
        setBooking(transformedBooking);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      toast.success('Payment successful! Redirecting to dashboard...');
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookingFromHistory = async (bookingId: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/bookings/my-bookings`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
          credentials: 'include',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch bookings');
      }

      const data = await response.json();

      if (data.success && data.data?.bookings) {
        const foundBooking = data.data.bookings.find(
          (b: any) => b.id === bookingId
        );

        if (foundBooking) {
          const transformedBooking: SuccessBooking = {
            id: foundBooking.id,
            status: foundBooking.status,
            attendees: foundBooking.attendees,
            totalAmount: foundBooking.totalAmount,
            eventId: foundBooking.eventId,
            createdAt: foundBooking.createdAt,
            updatedAt: foundBooking.updatedAt,
            event: {
              id: foundBooking.event?.id || '',
              title: foundBooking.event?.title || 'Event',
              date: foundBooking.event?.date || new Date().toISOString(),
              time: foundBooking.event?.time || '00:00',
              location: foundBooking.event?.location || 'Unknown Location',
              image: foundBooking.event?.image,
              price: foundBooking.event?.price || 0,
            },
          };
          setBooking(transformedBooking);
        }
      }
    } catch (error) {
      console.error('Failed to fetch booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 flex items-center justify-center">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-4">
            Payment Successful!
          </h1>
          <p className="text-gray-400 mb-6">
            Your payment was processed successfully.
          </p>
          <div className="space-y-3">
            <Button
              variant="primary"
              onClick={() => router.push('/dashboard')}
              className="w-full"
            >
              Go to Dashboard
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/events')}
              className="w-full"
            >
              Browse More Events
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Payment Successful!
            </h1>
            <p className="text-gray-400 text-lg">
              Your booking has been confirmed. Check your email for details.
            </p>
          </div>

          <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Booking Confirmation
            </h2>

            <div className="space-y-4 mb-6 text-left">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">Event Date</p>
                  <p className="text-white">
                    {new Date(booking.event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">Time</p>
                  <p className="text-white">{booking.event.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white">{booking.event.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">Attendees</p>
                  <p className="text-white">{booking.attendees} people</p>
                </div>
              </div>
            </div>

            <div className="border-t border-dark-700 pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400">Booking ID</span>
                <span className="text-white font-mono text-sm">
                  {booking.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400">Event</span>
                <span className="text-white font-semibold">
                  {booking.event.title}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Amount</span>
                <span className="text-2xl font-bold text-green-400">
                  ${booking.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => router.push(`/events/${booking.event.id}`)}
              className="group"
            >
              View Event Details
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push('/dashboard')}
            >
              Go to Dashboard
            </Button>
            <Button variant="ghost" size="lg" onClick={() => window.print()}>
              Print Confirmation
            </Button>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            <p>A confirmation email has been sent to {user?.email}</p>
            <p className="mt-2">
              Need help? Contact support at support@eventhub.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
