/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import type {
  ApiResponse,
  AuthResponse,
  Booking,
  BookingResponse,
  BookingsResponse,
  ConfirmPaymentData,
  CreateBookingData,
  CreatePaymentIntentData,
  CreateReviewData,
  Event,
  LoginCredentials,
  PaymentIntentResponse,
  PaymentResponse,
  PaymentsResponse,
  RegisterData,
  ReviewResponse,
  ReviewsResponse,
  StatsResponse,
  UpdateProfileData,
  User,
  UserResponse,
} from './api-types';
import { PaginatedResponse } from './types';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(
          `${API_URL}/auth/refresh`,
          {},
          {
            withCredentials: true,
          }
        );

        const { accessToken } = response.data.data;
        Cookies.set('accessToken', accessToken, {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
        });

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');

        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    }

    return Promise.reject(error);
  }
);

export const uploadAPI = {
  uploadEventImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);

    return api.post<ApiResponse<{ url: string; publicId: string }>>(
      '/uploads/events',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  },

  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);

    return api.post<ApiResponse<{ url: string; publicId: string }>>(
      '/uploads/avatar',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  },
};

export const authAPI = {
  register: (data: RegisterData) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),
  login: (data: LoginCredentials) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', data),
  logout: () => api.post<ApiResponse>('/auth/logout'),
  getMe: () => api.get<ApiResponse<UserResponse>>('/auth/me'),
  refresh: () =>
    api.post<ApiResponse<{ accessToken: string }>>('/auth/refresh'),
  verifyEmail: (token: string) =>
    api.post<ApiResponse>('/auth/verify-email', { token }),
  resendVerification: (email: string) =>
    api.post<ApiResponse>('/auth/resend-verification', { email }),
};

export const userAPI = {
  getProfile: (id: string) =>
    api.get<ApiResponse<UserResponse>>(`/users/${id}`),
  updateProfile: (data: UpdateProfileData) =>
    api.put<ApiResponse<UserResponse>>('/users/profile', data),
  getTopHosts: (limit?: number) =>
    api.get<ApiResponse<{ hosts: User[] }>>(
      `/users/hosts/top?limit=${limit || 10}`
    ),
};

export const eventAPI = {
  getEvents: (params?: any) => {
    const processedParams = params
      ? {
          ...params,
          page: params.page ? parseInt(params.page, 10) : 1,
          limit: params.limit ? parseInt(params.limit, 10) : 10,
        }
      : undefined;

    return api.get<ApiResponse<PaginatedResponse<Event>>>('/events', {
      params: processedParams,
    });
  },
  getEvent: (id: string) =>
    api.get(`/events/${id}`).then((response) => {
      if (response.data.success) {
        const eventData =
          response.data.data?.event || response.data.data || response.data;

        return {
          ...response,
          data: {
            ...response.data,
            data: {
              event: eventData,
            },
          },
        };
      }

      return response;
    }),
  createEvent: (data: any) =>
    api.post<ApiResponse<{ event: Event }>>('/events', data),
  updateEvent: (id: string, data: any) =>
    api.put<ApiResponse<{ event: Event }>>(`/events/${id}`, data),
  deleteEvent: (id: string) => api.delete<ApiResponse>(`/events/${id}`),
};

export const bookingAPI = {
  createBooking: (data: CreateBookingData) =>
    api.post<ApiResponse<BookingResponse>>('/bookings', data),
  getUserBookings: () =>
    api.get<ApiResponse<BookingsResponse>>('/bookings/my-bookings'),
  cancelBooking: (id: string) =>
    api.put<ApiResponse<BookingResponse>>(`/bookings/${id}/cancel`),
};

export const paymentAPI = {
  createPaymentIntent: (data: CreatePaymentIntentData) =>
    api.post<ApiResponse<PaymentIntentResponse>>(
      '/payments/create-intent',
      data
    ),
  confirmPayment: (data: ConfirmPaymentData) =>
    api.post<ApiResponse<PaymentResponse>>('/payments/confirm', data),
  getPaymentHistory: () =>
    api.get<ApiResponse<PaymentsResponse>>('/payments/history'),
  checkout: (data: { eventId: string; attendees: number }) =>
    api.post<ApiResponse<{ sessionId: string; url: string }>>(
      '/payments/checkout',
      data
    ),
  verifyPayment: (sessionId: string) =>
    api.get<ApiResponse<{ booking: Booking }>>(`/payments/verify/${sessionId}`),
};

export const reviewAPI = {
  createReview: (data: CreateReviewData) =>
    api.post<ApiResponse<ReviewResponse>>('/reviews', data),
  getEventReviews: (eventId: string) =>
    api.get<ApiResponse<ReviewsResponse>>(`/reviews/event/${eventId}`),
  getHostReviews: (hostId: string) =>
    api.get<ApiResponse<ReviewsResponse>>(`/reviews/host/${hostId}`),
};

export const adminAPI = {
  getUsers: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<{ users: User[]; pagination: any }>>('/admin/users', {
      params,
    }),
  getEvents: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<{ events: Event[]; pagination: any }>>(
      '/admin/events',
      { params }
    ),
  getStats: () => api.get<ApiResponse<StatsResponse>>('/admin/stats'),
  getUser: (id: string) =>
    api.get<ApiResponse<{ user: User }>>(`/admin/users/${id}`),
  updateUserStatus: (id: string, data: { isActive: boolean }) =>
    api.patch<ApiResponse<UserResponse>>(`/admin/users/${id}/status`, data),
  updateUser: (id: string, data: any) =>
    api.put<ApiResponse<UserResponse>>(`/admin/users/${id}`, data),
  deleteEvent: (id: string) => api.delete<ApiResponse>(`/admin/events/${id}`),
};

export const waitlistAPI = {
  joinWaitlist: (eventId: string) =>
    api.post<ApiResponse<{ waitlist: any }>>(`/waitlists/${eventId}`),
  leaveWaitlist: (eventId: string) =>
    api.delete<ApiResponse>(`/waitlists/${eventId}`),
  getWaitlist: (eventId: string) =>
    api.get<ApiResponse<{ waitlist: any[] }>>(`/waitlists/${eventId}`),
};

export const notificationAPI = {
  getNotifications: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<{ notifications: any[] }>>('/notifications', {
      params,
    }),
  markAsRead: (id: string) => api.put<ApiResponse>(`/notifications/${id}/read`),
  markAllAsRead: () => api.put<ApiResponse>('/notifications/read-all'),
};

export default api;
