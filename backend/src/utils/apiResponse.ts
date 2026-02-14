/**
 * Standard API Response Utilities
 * Provides helper functions to create consistent API responses
 */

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

/**
 * Create a success response
 * @param data - The data to return
 * @param statusCode - HTTP status code (default: 200)
 */
export const successResponse = <T>(data: T, statusCode: number = 200): { statusCode: number; body: ApiSuccessResponse<T> } => {
    return {
        statusCode,
        body: {
            success: true,
            data,
        },
    };
};

/**
 * Create an error response
 * @param error - Error message
 * @param statusCode - HTTP status code (default: 500)
 * @param code - Optional error code
 */
export const errorResponse = (
    error: string,
    statusCode: number = 500,
    code?: string
): { statusCode: number; body: ApiErrorResponse } => {
    return {
        statusCode,
        body: {
            success: false,
            error,
            ...(code && { code }),
        },
    };
};
