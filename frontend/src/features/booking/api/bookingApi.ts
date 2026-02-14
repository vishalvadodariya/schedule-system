import { httpClient } from '../../../lib/http/client';
import type { BookingSlot, LinkData, CreateBookingData } from '../types';

export const bookingApi = {
  getLink: async (slug: string): Promise<LinkData> => {
    return httpClient.get<LinkData>(`/link/${slug}`);
  },

  getAvailableSlots: async (slug: string, date: string): Promise<BookingSlot[]> => {
    return httpClient.get<BookingSlot[]>(`/link/${slug}/slots`, {
      params: { date },
    });
  },

  createBooking: async (data: CreateBookingData): Promise<{ id: string }> => {
    return httpClient.post<{ id: string }>('/booking', data);
  },

  getUserBookings: async (): Promise<any[]> => {
    return httpClient.get<any[]>('/booking');
  },
};
