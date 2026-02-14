import { httpClient } from '../../../lib/http/client';
import type { AuthResponse } from '../types';

export const authApi = {
    login: async (data: any): Promise<AuthResponse> => {
        return httpClient.post<AuthResponse>('/auth/login', data);
    },
    register: async (data: any): Promise<AuthResponse> => {
        return httpClient.post<AuthResponse>('/auth/register', data);
    },
};
