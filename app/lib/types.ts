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
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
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

export interface Booking {
  id: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'ATTENDED' | 'NO_SHOW';
  attendees: number;
  totalAmount: number;
  userId: string;
  eventId: string;
  createdAt: string;
  updatedAt: string;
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

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  isVerified: boolean;
  userId: string;
  eventId: string;
  hostId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: Record<string, unknown>;
  userId: string;
  eventId?: string;
  createdAt: string;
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

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  interests?: string[];
  location?: string;
  avatar?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  statusCode: number;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface UserResponse {
  user: User;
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

export interface BookingResponse {
  booking: Booking;
}

export interface BookingsResponse {
  bookings: Booking[];
}

export interface PaymentIntentResponse {
  clientSecret: string;
  paymentId: string;
  amount: number;
}

export interface PaymentResponse {
  payment: Payment;
}

export interface PaymentsResponse {
  payments: Payment[];
}

export interface ReviewResponse {
  review: Review;
}

export interface ReviewsResponse {
  reviews: Review[];
}

export interface StatsResponse {
  stats: PlatformStats;
}

export interface PaginatedResponse<T> {
  events: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface EventFilters {
  category?: string;
  location?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
  search?: string;
}

export interface PlatformStats {
  totalUsers: number;
  totalHosts: number;
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  recentEvents: Event[];
}

export interface ChatMessage {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  timestamp: Date;
}
