export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_CODE: '/auth/resend-code',
    FORGOT_PASSWORD: '/auth/forgot-password',
    VERIFY_RESET_OTP: '/auth/verify-reset-otp',
    RESET_PASSWORD: '/auth/reset-password',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    ME: '/users/me',
    COMPLETE_PARTICIPANT_PROFILE: '/users/me/participant-profile',
    COMPLETE_PROVIDER_PROFILE: '/users/me/provider-profile',
    SETTINGS: '/users/me/settings',
    DELETE_REQUEST: '/users/me/delete-request',
  },
  CHALLENGES: {
    LIST: '/challenges',
    FEATURED: '/challenges/featured',
    DETAIL: (id: string) => `/challenges/${id}`,
    JOIN: (id: string) => `/challenges/${id}/join`,
  },
  REPORTS: {
    CREATE: '/reports',
  },
} as const;
