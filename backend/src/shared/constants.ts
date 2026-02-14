/**
 * Backend Constants
 * Error messages, validation rules, and other constants used in the backend
 */

export const ERROR_MESSAGES = {
    // Authentication
    AUTH: {
        INVALID_CREDENTIALS: 'Invalid email or password.',
        USER_EXISTS: 'User already exists',
        UNAUTHORIZED: 'Unauthorized access',
        EMAIL_REQUIRED: 'Email is required',
        EMAIL_INVALID: 'Please enter a valid email address.',
        PASSWORD_REQUIRED: 'Password is required',
        PASSWORD_MIN_LENGTH: 'Password must be at least 6 characters long.',
        NAME_REQUIRED: 'Please enter your full name.',
    },

    // Availability
    AVAILABILITY: {
        FUTURE_ONLY: 'Availability can only be set for future dates and times.',
        END_AFTER_START: 'End time must be after start time.',
        DATE_REQUIRED: 'Date is required',
        START_TIME_REQUIRED: 'Start time is required',
        END_TIME_REQUIRED: 'End time is required',
        INVALID_DATE_FORMAT: 'Invalid date format. Use YYYY-MM-DD',
        INVALID_TIME_FORMAT: 'Invalid time format. Use HH:mm',
    },

    // Booking
    BOOKING: {
        FUTURE_ONLY: 'Bookings can only be scheduled for future times.',
        SLOT_UNAVAILABLE: 'Time slot already booked',
        LINK_NOT_FOUND: 'Booking link not found',
        NAME_REQUIRED: 'Name is required',
        EMAIL_REQUIRED: 'Email is required',
        EMAIL_INVALID: 'Please enter a valid email address.',
    },

    // Link
    LINK: {
        NOT_FOUND: 'Link not found',
        OWNERSHIP_ERROR: 'One or more availability slots were not found or do not belong to you.',
        PAST_AVAILABILITY_ERROR: 'Cannot create a booking link using past availability slots.',
        AVAILABILITY_IDS_REQUIRED: 'At least one availability slot is required',
    },

    // General
    GENERAL: {
        VALIDATION_ERROR: 'Validation error',
        INTERNAL_ERROR: 'Internal server error',
        NOT_FOUND: 'Resource not found',
        DUPLICATE_ENTRY: 'Duplicate entry',
        REQUIRED_FIELD: 'This field is required',
    },
} as const;

export const VALIDATION_RULES = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    DATE_REGEX: /^\d{4}-\d{2}-\d{2}$/,
    TIME_REGEX: /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/,
    PASSWORD_MIN_LENGTH: 6,
    NAME_MIN_LENGTH: 1,
    SLOT_DURATION_MINUTES: 30,
} as const;

export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
} as const;
