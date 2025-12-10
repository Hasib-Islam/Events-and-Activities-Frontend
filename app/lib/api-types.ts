/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios';

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  statusCode: number;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: 'USER' | 'HOST' | 'ADMIN';
    avatar?: string;
    bio?: string;
    interests?: string[];
    location?: string;
    rating?: number;
    reviewCount?: number;
    isVerified?: boolean;
    createdAt: string;
    updatedAt: string;
  };
  accessToken: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'HOST' | 'ADMIN';
  avatar?: string;
  bio?: string;
  interests?: string[];
  location?: string;
  rating: number;
  reviewCount: number;
  isActive: boolean;
  isVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserResponse {
  user: User;
}

export interface Event {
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
  status: 'DRAFT' | 'OPEN' | 'FULL' | 'CANCELLED' | 'COMPLETED';
  tags: string[];
  hostId: string;
  host: {
    id: string;
    name: string;
    avatar?: string;
    rating: number;
    reviewCount: number;
    bio?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface EventSubset {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  price: number;
}

export interface EventResponse {
  event: Event;
}

export interface EventsResponse {
  events: Event[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface Booking {
  id: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'ATTENDED' | 'NO_SHOW';
  attendees: number;
  totalAmount: number;
  userId: string;
  eventId: string;
  event?: Event;
  createdAt: string;
  updatedAt: string;
}

export interface BookingWithEventSubset extends Omit<Booking, 'event'> {
  event: EventSubset;
}

export interface BookingResponse {
  booking: Booking;
}

export interface BookingsResponse {
  bookings: Booking[];
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  stripePaymentIntentId?: string;
  stripeSessionId?: string;
  bookingId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentResponse {
  payment: Payment;
}

export interface PaymentWithBooking extends Payment {
  booking: {
    id: string;
    status: string;
    attendees: number;
    totalAmount: number;
    eventId: string;
    event: EventSubset;
    createdAt: string;
    updatedAt: string;
  };
}

export interface PaymentsResponse {
  payments: (Payment | PaymentWithBooking)[];
}

export interface PaymentIntentResponse {
  clientSecret: string;
  paymentId: string;
  amount: number;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  isVerified: boolean;
  userId: string;
  eventId: string;
  hostId: string;
  user?: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ReviewResponse {
  review: Review;
}

export interface ReviewsResponse {
  reviews: Review[];
}

export interface PlatformStats {
  totalUsers: number;
  totalHosts: number;
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  recentEvents: Event[];
}

export interface StatsResponse {
  stats: PlatformStats;
}

export interface PaymentSessionResponse {
  sessionId: string;
  url?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: 'USER' | 'HOST';
}

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  interests?: string[];
  location?: string;
  avatar?: string;
}

export interface EventFilters {
  category?: string;
  location?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
  search?: string;
  hostId?: string;
}

export interface CreateEventData {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  latitude?: number;
  longitude?: number;
  category: string;
  minParticipants: number;
  maxParticipants: number;
  price: number;
  tags: string[];
  image?: string;
}

export interface UpdateEventData extends Partial<CreateEventData> {
  status?: 'DRAFT' | 'OPEN' | 'FULL' | 'CANCELLED' | 'COMPLETED';
}

export interface CreateBookingData {
  eventId: string;
  attendees: number;
}

export interface CreatePaymentIntentData {
  bookingId: string;
}

export interface ConfirmPaymentData {
  paymentIntentId: string;
  bookingId: string;
}

export interface CreateReviewData {
  eventId: string;
  rating: number;
  comment?: string;
}

export type ApiFunction<T, D = any> = (
  data?: D
) => Promise<AxiosResponse<ApiResponse<T>>>;
