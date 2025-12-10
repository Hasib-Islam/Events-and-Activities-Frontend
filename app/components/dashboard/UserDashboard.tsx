'use client';

import { Button } from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { bookingAPI } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { ArrowRight, Calendar, Clock, MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  price: number;
  status: string;
  currentParticipants: number;
  maxParticipants: number;
  host: {
    id: string;
    name: string;
    avatar?: string;
  };
}

interface Booking {
  id: string;
  status: string;
  attendees: number;
  totalAmount: number;
  eventId: string;
  event?: Event;
  payment?: {
    id: string;
    status: string;
    amount: number;
  };
}

interface UserDashboardProps {
  userId: string;
}

export default function UserDashboard({ userId }: UserDashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookingsResponse = await bookingAPI.getUserBookings();

        if (
          bookingsResponse.data.success &&
          bookingsResponse.data.data?.bookings
        ) {
          setBookings(bookingsResponse.data.data.bookings);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const upcomingEvents = bookings.filter(
    (b) =>
      new Date(b.event?.date || '') > new Date() && b.status === 'CONFIRMED'
  );
  const pastEvents = bookings.filter(
    (b) => new Date(b.event?.date || '') <= new Date()
  );

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Your Events Dashboard
            </h2>
            <p className="text-gray-300">
              Stay updated with your upcoming events and activities
            </p>
          </div>
          <Link href="/events">
            <Button variant="primary">
              Browse Events
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-dark-800/50 border border-dark-700 rounded-xl p-4">
          <p className="text-sm text-gray-400 mb-1">Total Bookings</p>
          <p className="text-2xl font-bold text-white">{bookings.length}</p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700 rounded-xl p-4">
          <p className="text-sm text-gray-400 mb-1">Upcoming</p>
          <p className="text-2xl font-bold text-white">
            {upcomingEvents.length}
          </p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700 rounded-xl p-4">
          <p className="text-sm text-gray-400 mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-white">
            ${bookings.reduce((sum, b) => sum + b.totalAmount, 0).toFixed(2)}
          </p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700 rounded-xl p-4">
          <p className="text-sm text-gray-400 mb-1">Attended</p>
          <p className="text-2xl font-bold text-white">{pastEvents.length}</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
          {upcomingEvents.length > 0 && (
            <Link href="/events">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          )}
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="bg-dark-800/50 rounded-xl p-8 text-center">
            <Calendar className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">No upcoming events</p>
            <p className="text-sm text-gray-500 mb-4">
              Start exploring events to join exciting activities
            </p>
            <Link href="/events">
              <Button>Explore Events</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.slice(0, 6).map((booking) => (
              <div
                key={booking.id}
                className="bg-dark-800/50 border border-dark-700 rounded-xl p-4 hover:border-primary-500/50 transition-colors group"
              >
                <div className="relative h-40 rounded-lg overflow-hidden mb-4">
                  <ImageWithFallback
                    src={booking.event?.image}
                    alt={booking.event?.title || 'Event'}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    fallbackSrc="/default-event.jpg"
                  />
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-green-500/20 text-green-400'
                          : booking.status === 'PENDING'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-2 truncate">
                  {booking.event?.title}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    {booking.event?.date
                      ? formatDate(booking.event.date)
                      : 'Date not set'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock className="w-4 h-4" />
                    {booking.event?.time || 'Time not set'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4" />
                    {booking.event?.location || 'Location not set'}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Users className="w-4 h-4" />
                      {booking.attendees}{' '}
                      {booking.attendees === 1 ? 'person' : 'people'}
                    </div>
                    <span className="text-primary-400 font-semibold">
                      ${booking.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
                <Link href={`/events/${booking.eventId}`}>
                  <Button variant="outline" className="w-full mt-4">
                    View Details
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Past Events</h2>
          <div className="bg-dark-800/50 border border-dark-700 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-700">
                    <th className="text-left p-4 text-gray-400 font-medium">
                      Event
                    </th>
                    <th className="text-left p-4 text-gray-400 font-medium">
                      Date
                    </th>
                    <th className="text-left p-4 text-gray-400 font-medium">
                      Attendees
                    </th>
                    <th className="text-left p-4 text-gray-400 font-medium">
                      Amount
                    </th>
                    <th className="text-left p-4 text-gray-400 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pastEvents.slice(0, 5).map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-dark-700/50 hover:bg-dark-700/30"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden">
                            <ImageWithFallback
                              src={booking.event?.image}
                              alt={booking.event?.title || 'Event'}
                              width={40}
                              height={40}
                              className="object-cover"
                              fallbackSrc="/default-event.jpg"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              {booking.event?.title}
                            </p>
                            <p className="text-sm text-gray-400">
                              {booking.event?.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-300">
                        {booking.event?.date
                          ? formatDate(booking.event.date)
                          : '-'}
                      </td>
                      <td className="p-4 text-gray-300">{booking.attendees}</td>
                      <td className="p-4 text-gray-300">
                        ${booking.totalAmount.toFixed(2)}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'ATTENDED'
                              ? 'bg-green-500/20 text-green-400'
                              : booking.status === 'CANCELLED'
                              ? 'bg-red-500/20 text-red-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
