/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { useAuth } from '@/contexts/AuthContext';
import { eventAPI, reviewAPI } from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  MapPin,
  Star,
  Users,
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

const reviewSchema = z.object({
  rating: z.number().min(1, 'Rating is required').max(5),
  comment: z.string().min(1, 'Comment is required').max(500),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
      comment: '',
    },
  });

  const rating = watch('rating');

  useEffect(() => {
    const fetchEvent = async () => {
      if (!params.id) return;

      try {
        const response = await eventAPI.getEvent(params.id as string);
        if (response.data.success && response.data.data?.event) {
          setEvent(response.data.data.event);
        }
      } catch (error) {
        console.error('Failed to fetch event:', error);
        toast.error('Failed to load event details');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [params.id]);

  const onSubmit = async (data: ReviewFormData) => {
    if (!user || !event) return;

    try {
      setSubmitting(true);
      const response = await reviewAPI.createReview({
        eventId: event.id,
        rating: data.rating,
        comment: data.comment,
      });

      if (response.data.success) {
        toast.success('Review submitted successfully!');
        router.push(`/events/${event.id}`);
      }
    } catch (error: any) {
      console.error('Failed to submit review:', error);
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Event Not Found
          </h1>
          <Button variant="primary" onClick={() => router.push('/events')}>
            Back to Events
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Event
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Write a Review</h1>
          <p className="text-gray-400">
            Share your experience for &quot;{event.title}&quot;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">
                  Your Rating
                </h2>
                <div className="flex items-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setValue('rating', star)}
                      className="text-3xl transition-transform hover:scale-110"
                    >
                      <Star
                        className={`
                          w-10 h-10
                          ${
                            star <= rating
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-gray-600'
                          }
                        `}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="hidden"
                  {...register('rating', { valueAsNumber: true })}
                />
                {errors.rating && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.rating.message}
                  </p>
                )}
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">
                  Your Review
                </h2>
                <Textarea
                  label="Review"
                  placeholder="Share your experience..."
                  rows={6}
                  {...register('comment')}
                  error={errors.comment?.message}
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  loading={submitting}
                  className="flex-1"
                >
                  Submit Review
                </Button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Event Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-sm text-gray-400">Date & Time</p>
                    <p className="text-white">{event.date}</p>
                    <p className="text-gray-400 text-sm">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary-400" />
                  <div>
                    <p className="text-sm text-gray-400">Participants</p>
                    <p className="text-white">
                      {event.currentParticipants}/{event.maxParticipants}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Review Guidelines
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Be honest and specific about your experience
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Focus on the event and host&apos;s organization
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Avoid personal attacks or offensive language
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Your review will be visible to others
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
