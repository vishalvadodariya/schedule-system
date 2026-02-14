import { httpClient } from '../../../lib/http/client';
import type { Availability, CreateAvailabilityData } from '../types';

export const availabilityApi = {
  create: async (data: CreateAvailabilityData): Promise<Availability> => {
    return httpClient.post<Availability>('/availability', data);
  },

  getAll: async (): Promise<Availability[]> => {
    return httpClient.get<Availability[]>('/availability');
  },
};
