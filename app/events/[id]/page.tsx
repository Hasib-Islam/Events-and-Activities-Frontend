/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import ProtectedRoute from '@/app/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { useAuth } from '@/contexts/AuthContext';
import { bookingAPI, eventAPI, paymentAPI } from '@/lib/api';
import { cn, formatDate } from '@/lib/utils';
import {
  ArrowLeft,
  Calendar,
  Clock,
  DollarSign,
  MapPin,
  Star,
  Users,
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface EventDetails {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  latitude?: number;
  longitude?: number;
  category: string;
  image?: string;
  minParticipants: number;
  maxParticipants: number;
  currentParticipants: number;
  price: number;
  status: string;
  tags: string[];
  hostId: string;
  host: {
    id: string;
    name: string;
    avatar?: string;
    bio?: string;
    rating: number;
    reviewCount: number;
  };
  bookings?: Array<{
    id: string;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
    status: string;
    attendees: number;
  }>;
  reviews?: Array<{
    id: string;
    rating: number;
    comment?: string;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
    createdAt: string;
  }>;
  _count?: {
    bookings: number;
    reviews: number;
    waitlists: number;
  };
  createdAt: string;
  updatedAt: string;
}

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [event, setEvent] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [attendees, setAttendees] = useState(1);

  const eventId = params.id as string;

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const response = await eventAPI.getEvent(eventId);

        if (response.data.success && response.data.data?.event) {
          setEvent(response.data.data.event);
        } else {
          toast.error('Event not found');
          router.push('/events');
        }
      } catch (error: any) {
        console.error('Failed to fetch event:', error);
        toast.error(error.response?.data?.message || 'Failed to load event');
        router.push('/events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId, router]);

  const handleJoinEvent = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    try {
      setJoining(true);

      const response = await paymentAPI.checkout({
        eventId,
        attendees,
      });

      const checkoutData = response.data.data;

      if (checkoutData.url) {
        window.open(checkoutData.url, '_self');
      } else if (checkoutData.sessionId) {
        const stripeUrl = `https://checkout.stripe.com/c/pay/${checkoutData.sessionId}`;
        window.open(stripeUrl, '_self');
      }
    } catch (error: any) {
      console.error('Failed to join event:', error);
      toast.error(error.response?.data?.message || 'Failed to join event');
    } finally {
      setJoining(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!event?.bookings) return;

    const booking = event.bookings.find((b) => b.user.id === user?.id);
    if (!booking) return;

    try {
      const response = await bookingAPI.cancelBooking(booking.id);
      if (response.data.success) {
        toast.success('Booking cancelled successfully');
        const eventResponse = await eventAPI.getEvent(eventId);
        if (eventResponse.data.success && eventResponse.data.data?.event) {
          setEvent(eventResponse.data.data.event);
        }
      }
    } catch (error: any) {
      console.error('Failed to cancel booking:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!event) {
    return null;
  }

  const isHost = user?.id === event.hostId;
  const hasJoined = event.bookings?.some((b) => b.user.id === user?.id);
  const availableSpots = event.maxParticipants - event.currentParticipants;
  const isFull = availableSpots <= 0;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Events
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="relative h-96 rounded-2xl overflow-hidden mb-6">
                <div className="relative w-full h-full">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    fallbackSrc="/default-event.jpg"
                    priority
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <span
                    className={cn(
                      'px-3 py-1 rounded-full text-xs font-semibold',
                      event.status === 'OPEN'
                        ? 'bg-green-500/20 text-green-400'
                        : event.status === 'FULL'
                        ? 'bg-red-500/20 text-red-400'
                        : event.status === 'CANCELLED'
                        ? 'bg-gray-500/20 text-gray-400'
                        : 'bg-blue-500/20 text-blue-400'
                    )}
                  >
                    {event.status}
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-4">
                  {event.title}
                </h1>
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-dark-800 text-gray-400 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 whitespace-pre-line">
                  {event.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="text-white">{formatDate(event.date)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary-500/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-secondary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Time</p>
                    <p className="text-white">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white">{event.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Participants</p>
                    <p className="text-white">
                      {event.currentParticipants} / {event.maxParticipants}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-dark-800/50 backdrop-blur-xl border border-dark-700 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-3xl font-bold text-white">
                        ${event.price.toFixed(2)}
                      </p>
                      <p className="text-gray-400">per person</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-primary-400" />
                  </div>

                  {isHost ? (
                    <div className="text-center p-4 bg-primary-500/10 rounded-xl mb-6">
                      <p className="text-primary-400 font-semibold">
                        You are hosting this event
                      </p>
                      <Button
                        variant="outline"
                        className="w-full mt-4"
                        onClick={() => router.push(`/events/${event.id}/edit`)}
                      >
                        Edit Event
                      </Button>
                    </div>
                  ) : hasJoined ? (
                    <div className="text-center p-4 bg-green-500/10 rounded-xl mb-6">
                      <p className="text-green-400 font-semibold">
                        ✓ You&apos;re attending this event
                      </p>
                      <Button
                        variant="outline"
                        className="w-full mt-4"
                        onClick={handleCancelBooking}
                      >
                        Cancel Booking
                      </Button>
                    </div>
                  ) : isFull ? (
                    <div className="text-center p-4 bg-red-500/10 rounded-xl mb-6">
                      <p className="text-red-400 font-semibold">
                        Event is full
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Number of attendees
                        </label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              setAttendees(Math.max(1, attendees - 1))
                            }
                            disabled={attendees <= 1}
                          >
                            -
                          </Button>
                          <span className="flex-1 text-center text-2xl font-bold text-white">
                            {attendees}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              setAttendees(
                                Math.min(availableSpots, attendees + 1)
                              )
                            }
                            disabled={attendees >= availableSpots}
                          >
                            +
                          </Button>
                        </div>
                        <p className="text-sm text-gray-400 text-center mt-2">
                          {availableSpots} spots available
                        </p>
                      </div>

                      <Button
                        variant="primary"
                        className="w-full"
                        size="lg"
                        onClick={handleJoinEvent}
                        loading={joining}
                        disabled={isFull}
                      >
                        {isFull
                          ? 'Event Full'
                          : `Join Event - $${(event.price * attendees).toFixed(
                              2
                            )}`}
                      </Button>
                    </>
                  )}

                  <div className="mt-8 pt-6 border-t border-dark-700">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Hosted by
                    </h3>
                    <div className="flex items-center gap-4 p-4 bg-dark-800/30 rounded-xl">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={event.host.avatar}
                          alt={event.host.name}
                          width={64}
                          height={64}
                          className="object-cover"
                          fallbackSrc="/default-avatar.png"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white text-lg">
                          {event.host.name}
                        </h4>
                        {event.host.bio && (
                          <p className="text-gray-400 text-sm mt-1">
                            {event.host.bio}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-white font-medium">
                              {event.host.rating.toFixed(1)}
                            </span>
                            <span className="text-gray-400 text-sm">
                              ({event.host.reviewCount} reviews)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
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
