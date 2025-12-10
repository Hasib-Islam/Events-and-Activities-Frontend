/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useAuth } from '@/contexts/AuthContext';
import { eventAPI, uploadAPI } from '@/lib/api';
import { EVENT_CATEGORIES } from '@/lib/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  MapPin,
  Save,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

const eventSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description too long'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  location: z.string().min(1, 'Location is required'),
  latitude: z.union([z.number(), z.nan(), z.undefined()]).optional(),
  longitude: z.union([z.number(), z.nan(), z.undefined()]).optional(),
  category: z.string().min(1, 'Category is required'),
  minParticipants: z.number().min(1, 'Minimum 1 participant').max(1000),
  maxParticipants: z.number().min(1, 'Minimum 1 participant').max(10000),
  price: z.number().min(0, 'Price cannot be negative'),
  tags: z.array(z.string()),
  image: z.string().optional(),
  status: z
    .enum(['DRAFT', 'OPEN', 'FULL', 'CANCELLED', 'COMPLETED'])
    .optional(),
});

type EventFormData = z.infer<typeof eventSchema>;

export default function EditEventPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [tagInput, setTagInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const eventId = params.id as string;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      category: '',
      minParticipants: 1,
      maxParticipants: 10,
      price: 0,
      tags: [],
      image: '',
      latitude: undefined,
      longitude: undefined,
      status: 'OPEN',
    },
  });

  const tags = watch('tags');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const response = await eventAPI.getEvent(eventId);

        if (response.data.success && response.data.data?.event) {
          const event = response.data.data.event;

          let formattedDate = event.date;
          if (event.date.includes('T')) {
            formattedDate = event.date.split('T')[0];
          }

          reset({
            title: event.title,
            description: event.description,
            date: formattedDate,
            time: event.time || '',
            location: event.location,
            latitude: event.latitude || undefined,
            longitude: event.longitude || undefined,
            category: event.category,
            minParticipants: event.minParticipants,
            maxParticipants: event.maxParticipants,
            price: event.price,
            tags: event.tags || [],
            image: event.image || '',
            status: event.status || 'OPEN',
          });

          if (event.image) {
            setImagePreview(event.image);
          }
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

    if (eventId && isAuthenticated) {
      fetchEvent();
    }
  }, [eventId, isAuthenticated, router, reset]);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);

      const uploadResponse = await uploadAPI.uploadEventImage(file);

      if (uploadResponse.data.success) {
        const imageUrl = uploadResponse.data.data.url;
        setImagePreview(imageUrl);
        setValue('image', imageUrl);
        toast.success('Image uploaded successfully');
      }
    } catch (error: any) {
      console.error('Failed to upload image:', error);
      toast.error(error.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setValue('tags', [...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue(
      'tags',
      tags.filter((tag) => tag !== tagToRemove)
    );
  };

  const onSubmit = async (data: EventFormData) => {
    if (!isAuthenticated || user?.role !== 'HOST') {
      toast.error('You must be a host to edit events');
      return;
    }

    try {
      setSaving(true);

      const eventData = {
        title: data.title,
        description: data.description,
        date: data.date,
        time: data.time,
        location: data.location,
        category: data.category,
        minParticipants: data.minParticipants,
        maxParticipants: data.maxParticipants,
        price: data.price,
        tags: data.tags,
        image: data.image || undefined,
        latitude: Number.isNaN(data.latitude) ? undefined : data.latitude,
        longitude: Number.isNaN(data.longitude) ? undefined : data.longitude,
        status: data.status,
      };

      const response = await eventAPI.updateEvent(eventId, eventData);

      if (response.data.success) {
        toast.success('Event updated successfully!');
        router.push(`/events/${eventId}`);
      } else {
        throw new Error(response.data.message || 'Failed to update event');
      }
    } catch (error: any) {
      console.error('Failed to update event:', error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Failed to update event';
      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute requiredRole="HOST">
      <div className="min-h-screen bg-gradient-to-b from-dark-950 to-dark-900 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    Edit Event
                  </h1>
                  <p className="text-gray-400">Update your event details</p>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => router.push(`/events/${eventId}`)}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Event
                </Button>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <ImageIcon className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">
                    Event Image
                  </h2>
                </div>

                <div className="flex flex-col items-center">
                  {imagePreview ? (
                    <div className="relative w-full max-w-md h-64 rounded-xl overflow-hidden mb-4">
                      <ImageWithFallback
                        src={imagePreview}
                        alt="Event preview"
                        width={400}
                        height={256}
                        className="w-full h-full object-cover"
                        fallbackSrc="/default-event.jpg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview('');
                          setValue('image', '');
                        }}
                        className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-500 rounded-full transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className="w-full max-w-md h-64 rounded-xl border-2 border-dashed border-dark-600 flex flex-col items-center justify-center mb-4 hover:border-primary-500/50 transition-colors cursor-pointer"
                      onClick={triggerFileInput}
                    >
                      {uploadingImage ? (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mb-4"></div>
                          <p className="text-gray-400">Uploading image...</p>
                        </div>
                      ) : (
                        <>
                          <ImageIcon className="w-12 h-12 text-gray-500 mb-4" />
                          <p className="text-gray-400 mb-2">
                            Click to upload event image
                          </p>
                          <p className="text-sm text-gray-500">
                            PNG, JPG up to 5MB
                          </p>
                        </>
                      )}
                    </div>
                  )}

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={triggerFileInput}
                      loading={uploadingImage}
                    >
                      {imagePreview ? 'Change Image' : 'Upload Image'}
                    </Button>
                    {imagePreview && (
                      <Button
                        type="button"
                        variant="outline"
                        className="text-red-400 hover:text-red-300"
                        onClick={() => {
                          setImagePreview('');
                          setValue('image', '');
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove Image
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-6">
                  Basic Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Input
                      label="Event Title"
                      placeholder="Enter event title"
                      {...register('title')}
                      error={errors.title?.message}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Textarea
                      label="Description"
                      placeholder="Describe your event in detail..."
                      rows={4}
                      {...register('description')}
                      error={errors.description?.message}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      className="w-full rounded-xl border bg-dark-800/50 border-dark-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
                      {...register('category')}
                    >
                      <option value="">Select category</option>
                      {EVENT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-2 text-sm text-red-500">
                        {errors.category.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Status
                    </label>
                    <select
                      className="w-full rounded-xl border bg-dark-800/50 border-dark-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
                      {...register('status')}
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="OPEN">Open</option>
                      <option value="FULL">Full</option>
                      <option value="CANCELLED">Cancelled</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  </div>

                  <div>
                    <Input
                      label="Price ($)"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      {...register('price', { valueAsNumber: true })}
                      error={errors.price?.message}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">
                    Date & Time
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      label="Date"
                      type="date"
                      {...register('date')}
                      error={errors.date?.message}
                    />
                  </div>

                  <div>
                    <Input
                      label="Time"
                      type="time"
                      {...register('time')}
                      error={errors.time?.message}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">Location</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Input
                      label="Location"
                      placeholder="Enter event address"
                      {...register('location')}
                      error={errors.location?.message}
                    />
                  </div>

                  <div>
                    <Input
                      label="Latitude (optional)"
                      type="number"
                      step="any"
                      placeholder="23.8103"
                      {...register('latitude', { valueAsNumber: true })}
                      error={errors.latitude?.message}
                    />
                  </div>

                  <div>
                    <Input
                      label="Longitude (optional)"
                      type="number"
                      step="any"
                      placeholder="90.4125"
                      {...register('longitude', { valueAsNumber: true })}
                      error={errors.longitude?.message}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">
                    Participants
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      label="Minimum Participants"
                      type="number"
                      min="1"
                      {...register('minParticipants', { valueAsNumber: true })}
                      error={errors.minParticipants?.message}
                    />
                  </div>

                  <div>
                    <Input
                      label="Maximum Participants"
                      type="number"
                      min="1"
                      {...register('maxParticipants', { valueAsNumber: true })}
                      error={errors.maxParticipants?.message}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Tag className="w-6 h-6 text-primary-400" />
                  <h2 className="text-xl font-semibold text-white">Tags</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a tag"
                      value={tagInput}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setTagInput(e.target.value)
                      }
                      onKeyDown={(e: React.KeyboardEvent) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                    />
                    <Button type="button" onClick={addTag}>
                      Add
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <div
                        key={index}
                        className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full flex items-center gap-2"
                      >
                        <span>#{tag}</span>
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="text-primary-400 hover:text-primary-300"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push(`/events/${eventId}`)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  loading={saving}
                  className="flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
