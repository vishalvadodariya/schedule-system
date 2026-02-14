import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';
import type { ApiResponse } from '../../types/api';
import { ApiError } from '../../types/api';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Create axios instance with default config
const http = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor for auth token
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for handling errors
http.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    // If the response is successful but the API indicates an error
    if (response.data && response.data.success === false) {
      return Promise.reject(
        new ApiError(
          response.data.error || 'An error occurred',
          response.data.code,
          response.status
        )
      );
    }
    return response;
  },
  (error: AxiosError<ApiResponse>) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }

    // Extract message and code from API response if available
    const apiData = error.response?.data;
    const message = (apiData && !apiData.success) ? apiData.error : error.message;
    const code = (apiData && !apiData.success) ? apiData.code : 'NETWORK_ERROR';
    const status = error.response?.status;

    return Promise.reject(new ApiError(message || 'An error occurred', code, status));
  }
);

// Wrapper functions to provide better TypeScript support
export const httpClient = {
  get: async <T = any>(url: string, config?: any): Promise<T> => {
    const response = await http.get<ApiResponse<T>>(url, config);
    // Intersection ensures we have a success response
    return (response.data as any).data as T;
  },

  post: async <T = any, D = any>(
    url: string,
    data?: D,
    config?: any
  ): Promise<T> => {
    const response = await http.post<ApiResponse<T>>(url, data, config);
    return (response.data as any).data as T;
  },

  put: async <T = any, D = any>(
    url: string,
    data?: D,
    config?: any
  ): Promise<T> => {
    const response = await http.put<ApiResponse<T>>(url, data, config);
    return (response.data as any).data as T;
  },

  delete: async <T = any>(url: string, config?: any): Promise<T> => {
    const response = await http.delete<ApiResponse<T>>(url, config);
    return (response.data as any).data as T;
  },
};
