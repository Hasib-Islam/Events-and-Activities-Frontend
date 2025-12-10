/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import StripePayment from '@/components/payment/StripePayment';
import { useAuth } from '@/contexts/AuthContext';
import { bookingAPI } from '@/lib/api';
import { ArrowLeft, CreditCard, Calendar, MapPin, Users } from 'lucide-react';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const bookingId = searchParams.get('bookingId');
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!bookingId) {
      router.push('/events');
      return;
    }

    fetchBookingDetails();
  }, [bookingId, user, router]);

  const fetchBookingDetails = async () => {
    try {
      const response = await bookingAPI.getUserBookings();
      const bookings = response.data.data?.bookings || [];
      const currentBooking = bookings.find((b: any) => b.id === bookingId);

      if (currentBooking) {
        setBooking(currentBooking);
      } else {
        toast.error('Booking not found');
        router.push('/events');
      }
    } catch (error) {
      console.error('Failed to fetch booking:', error);
      toast.error('Failed to load booking details');
      router.push('/events');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    toast.success('Payment successful! Redirecting to confirmation...');
    setTimeout(() => {
      router.push(`/payment/success?bookingId=${bookingId}`);
    }, 1500);
  };

  const handlePaymentCancel = () => {
    router.push(`/events/${booking?.event.id}`);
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
          <h1 className="text-2xl font-bold text-white mb-4">
            Booking Not Found
          </h1>
          <Button variant="primary" onClick={() => router.push('/events')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Events
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Complete Your Payment
            </h1>
            <p className="text-gray-400 mb-8">
              Secure checkout powered by Stripe
            </p>

            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Booking Summary
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-white mb-2">
                    {booking.event.title}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(booking.event.date).toLocaleDateString()} at{' '}
                        {booking.event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{booking.event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>
                        {booking.attendees}{' '}
                        {booking.attendees === 1 ? 'attendee' : 'attendees'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-dark-700">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-400">Ticket Price</span>
                    <span className="text-white">
                      ${booking.event.price.toFixed(2)} × {booking.attendees}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span className="text-white">Total Amount</span>
                    <span className="text-primary-400">
                      ${booking.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dark-800/30 border border-dark-700 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-6 h-6 text-primary-400" />
                <h3 className="font-semibold text-white">Secure Payment</h3>
              </div>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>256-bit SSL encryption</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>PCI DSS compliant</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>No card details stored</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <StripePayment
                bookingId={booking.id}
                amount={booking.totalAmount}
                onSuccess={handlePaymentSuccess}
                onCancel={handlePaymentCancel}
              />
            </div>

            <div className="mt-6 text-center text-gray-500 text-sm">
              <p>
                By completing your payment, you agree to our{' '}
                <a
                  href="/terms"
                  className="text-primary-400 hover:text-primary-300"
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="/privacy"
                  className="text-primary-400 hover:text-primary-300"
                >
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
