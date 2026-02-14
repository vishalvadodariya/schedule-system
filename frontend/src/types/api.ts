// Base API response types
export interface ApiSuccessResponse<T = any> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse;

// Helper type to extract the data type from an API response
export type ApiResponseData<T> = T extends ApiSuccessResponse<infer U> ? U : never;

// API client error class
export class ApiError extends Error {
  code?: string;
  status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

// Type for API client options
export interface ApiClientOptions {
  baseURL?: string;
  headers?: Record<string, string>;
}
