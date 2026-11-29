import { User, UserRole } from '@/store/slices/authSlice';

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface VerifyOtpPayload {
  email: string;
  code: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  password: string;
  token?: string;
}

export interface ParticipantOnboardingPayload {
  country?: string;
  city?: string;
  phone?: string;
  bio?: string;
  professionalStatus?: string;
  fieldOfStudy?: string;
  skills: string[];
  interests: string[];
}

export interface ProviderOnboardingPayload {
  organizationName: string;
  organizationType: string;
  industry: string;
  country: string;
  website?: string;
  phone?: string;
  description?: string;
}

export interface ChallengeDto {
  id: string;
  category: string;
  status: 'Published' | 'Closed';
  title: string;
  providerName: string;
  deadline: string;
  reward: string;
  description: string;
  requirements: string[];
  briefFile?: string;
  rules?: string;
  teamSizeLabel?: string;
  joined?: boolean;
}

export interface ChallengeListParams {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ChallengeListResponse {
  items: ChallengeDto[];
  total: number;
  page: number;
  totalPages: number;
}

export interface UpdateProfilePayload {
  fullName?: string;
  professionalTitle?: string;
  bio?: string;
  education?: string;
  portfolioUrl?: string;
  skills?: string[];
}

export interface UserSettingsPayload {
  twoFactorEnabled?: boolean;
  challengeAlerts?: boolean;
  teamInvitations?: boolean;
  language?: 'en' | 'ar';
}
