/**
 * Frontend Constants
 * Error messages, UI labels, validation rules, and other constants used in the frontend
 */

export const ERROR_MESSAGES = {
    // Authentication
    AUTH: {
        INVALID_CREDENTIALS: 'Invalid email or password.',
        EMAIL_INVALID: 'Please enter a valid email address.',
        PASSWORD_MIN_LENGTH: 'Password must be at least 6 characters long.',
        NAME_REQUIRED: 'Please enter your full name.',
        FAILED_TO_LOGIN: 'Failed to login. Please check your credentials.',
        FAILED_TO_REGISTER: 'Failed to create account. Please try again.',
    },

    // Availability
    AVAILABILITY: {
        FUTURE_TIME_ONLY: 'Availability must be set for a future time.',
        END_AFTER_START: 'End time must be after start time.',
        FAILED_TO_SAVE: 'Failed to save availability. Please try again.',
        FAILED_TO_LOAD: 'Failed to load availability. Please try again.',
    },

    // Booking
    BOOKING: {
        NAME_REQUIRED: 'Name is required',
        EMAIL_REQUIRED: 'Email is required',
        EMAIL_INVALID: 'Please enter a valid email address.',
        INVALID_LINK: 'Invalid booking link. Redirecting...',
        FAILED_TO_LOAD: 'Failed to load booking link. Please try again.',
        FAILED_TO_CREATE: 'Failed to create booking. Please try again.',
        FAILED_TO_LOAD_SLOTS: 'Failed to load available slots',
    },

    // Link
    LINK: {
        FAILED_TO_GENERATE: 'Failed to generate booking link. Please try again.',
        FAILED_TO_LOAD: 'Failed to load booking links. Please try again.',
    },

    // General
    GENERAL: {
        SOMETHING_WENT_WRONG: 'Something went wrong. Please try again.',
        NETWORK_ERROR: 'Network error. Please check your connection.',
    },
} as const;

export const SUCCESS_MESSAGES = {
    AUTH: {
        REGISTER_SUCCESS: 'Account created successfully',
        LOGIN_SUCCESS: 'Logged in successfully',
    },
    AVAILABILITY: {
        CREATED: 'Availability saved successfully',
    },
    BOOKING: {
        CONFIRMED: 'Booking Confirmed!',
        SUCCESS: 'Your appointment has been scheduled successfully.',
    },
    LINK: {
        GENERATED: 'Booking link generated successfully',
        COPIED: 'Link copied to clipboard',
    },
} as const;

export const UI_LABELS = {
    // Auth
    AUTH: {
        LOGIN: 'Sign In',
        SIGNUP: 'Create Account',
        LOGOUT: 'Logout',
        EMAIL: 'Email Address',
        PASSWORD: 'Password',
        NAME: 'Full Name',
        WELCOME_BACK: 'Welcome Back',
        CREATE_ACCOUNT: 'Create Account',
        ALREADY_HAVE_ACCOUNT: 'Already have an account?',
        DONT_HAVE_ACCOUNT: "Don't have an account?",
        LOGIN_SUBTITLE: 'Log in to manage your schedule',
        SIGNUP_SUBTITLE: 'Start managing your availability today',
        SIGNING_IN: 'Signing in...',
        CREATING_ACCOUNT: 'Creating account...',
    },

    // Availability
    AVAILABILITY: {
        TITLE: 'Manage Your Availability',
        SUBTITLE: 'Set your available time slots so others can book meetings with you.',
        DATE: 'Date',
        START_TIME: 'Start Time',
        END_TIME: 'End Time',
        SAVE: 'Save Availability',
        SAVING: 'Saving...',
        GENERATE_LINK: 'Generate Booking Link',
        SET_SLOT: 'Set Slot',
        YOUR_AVAILABILITY: 'Your Availability',
        NO_SLOTS: 'No availability slots yet',
    },

    // Booking
    BOOKING: {
        TITLE: 'Book Your Appointment',
        COMPLETE_BOOKING: 'Complete Your Booking',
        CONFIRM: 'Confirm Booking',
        CONFIRMING: 'Booking...',
        BACK_TO_CALENDAR: '← Back to Calendar',
        AVAILABLE_SLOTS: 'Available Time Slots for',
        NO_SLOTS: 'No available slots for this date.',
        SELECT_DATE: 'Select a date and time slot that works for you.',
        NAME_LABEL: 'Name *',
        EMAIL_LABEL: 'Email *',
        NAME_PLACEHOLDER: 'Enter your full name',
        EMAIL_PLACEHOLDER: 'Enter your email address',
    },

    // Bookings Dashboard
    BOOKINGS: {
        TITLE: 'Your Bookings',
        SUBTITLE: 'Manage and view all appointments scheduled with you.',
        NO_BOOKINGS: 'No Bookings Yet',
        NO_BOOKINGS_MESSAGE: 'Share your booking link to start getting appointments.',
        STATUS_CONFIRMED: 'Confirmed',
        LOADING: 'Loading bookings...',
    },

    // Links
    LINKS: {
        TITLE: 'Your Booking Links',
        COPY: 'Copy Link',
        VIEW: 'View',
        GENERATED_LINKS: 'Generated Links',
    },

    // General
    GENERAL: {
        LOADING: 'Loading...',
        ERROR: 'Error',
        SUCCESS: 'Success',
        CANCEL: 'Cancel',
        SAVE: 'Save',
        DELETE: 'Delete',
        EDIT: 'Edit',
        BACK: 'Back',
        NEXT: 'Next',
        SUBMIT: 'Submit',
        CLOSE: 'Close',
    },

    // 404
    NOT_FOUND: {
        TITLE: '404',
        MESSAGE: 'Page Not Found',
        BACK_HOME: 'Back to Home',
    },
} as const;

export const VALIDATION_RULES = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    DATE_REGEX: /^\d{4}-\d{2}-\d{2}$/,
    TIME_REGEX: /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/,
    PASSWORD_MIN_LENGTH: 6,
    NAME_MIN_LENGTH: 1,
} as const;

export const DATE_FORMATS = {
    ISO_DATE: 'YYYY-MM-DD',
    DISPLAY_DATE: 'DD/MM/YYYY',
    LOCALE_EN_GB: 'en-GB',
    LOCALE_EN_US: 'en-US',
} as const;

export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    BOOKINGS: '/bookings',
    BOOKING: '/book/:slug',
    NOT_FOUND: '*',
} as const;
