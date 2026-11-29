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
  PROVIDER: {
    DASHBOARD: '/provider/dashboard',
    CHALLENGES: '/provider/challenges',
    CHALLENGE_DETAIL: (id: string) => `/provider/challenges/${id}`,
    CHALLENGE_SETTINGS: (id: string) => `/provider/challenges/${id}/settings`,
    CHALLENGE_CLOSE: (id: string) => `/provider/challenges/${id}/close`,
    PAY_FEE: (id: string) => `/provider/challenges/${id}/pay`,
    SUBMISSIONS: (challengeId?: string) =>
      challengeId ? `/provider/challenges/${challengeId}/submissions` : '/provider/submissions',
    SUBMISSION_EVALUATE: (submissionId: string) =>
      `/provider/submissions/${submissionId}/evaluate`,
    SELECT_WINNERS: (challengeId: string) => `/provider/challenges/${challengeId}/winners`,
    REWARDS: (challengeId: string) => `/provider/challenges/${challengeId}/rewards`,
    NOTIFICATIONS: '/provider/notifications',
    NOTIFICATIONS_READ_ALL: '/provider/notifications/read-all',
    REPORTS: '/provider/reports',
  },
} as const;
