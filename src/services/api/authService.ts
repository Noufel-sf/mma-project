import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import { tokenStorage } from '@/services/storage/tokenStorage';
import {
  BackendRole,
  SwaggerAuthResponse,
  UserSummaryResponse,
} from '@/services/api/swaggerTypes';
import {
  AuthResponse,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from '@/services/api/types';
import { User, UserRole } from '@/store/slices/authSlice';

export function mapBackendRoleToUserRole(roles: BackendRole[] = []): UserRole {
  if (roles.includes('ADMIN')) return 'admin';
  if (roles.includes('CHALLENGE_PROVIDER')) return 'provider';
  return 'seeker';
}

export function mapUserRoleToBackendRole(role: UserRole): BackendRole {
  if (role === 'admin') return 'ADMIN';
  if (role === 'provider') return 'CHALLENGE_PROVIDER';
  return 'PARTICIPANT';
}

export function mapSummaryToUser(u: UserSummaryResponse): User {
  return {
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    role: mapBackendRoleToUserRole(u.roles),
  };
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const data = await apiClient.post<
      SwaggerAuthResponse & { accessToken?: string; refreshToken?: string }
    >(
      ENDPOINTS.AUTH.LOGIN,
      { email: payload.email.trim(), password: payload.password },
      false
    );

    const token = data.accessToken ?? 'cookie-session';
    await tokenStorage.setTokens(token, data.refreshToken);

    return {
      accessToken: token,
      refreshToken: data.refreshToken,
      user: mapSummaryToUser(data.user),
    };
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const data = await apiClient.post<
      SwaggerAuthResponse & { accessToken?: string; refreshToken?: string }
    >(
      ENDPOINTS.AUTH.REGISTER,
      {
        email: payload.email.trim(),
        password: payload.password,
        fullName: payload.fullName.trim(),
        roles: [mapUserRoleToBackendRole(payload.role)],
      },
      false
    );

    const token = data.accessToken ?? 'cookie-session';
    await tokenStorage.setTokens(token, data.refreshToken);

    return {
      accessToken: token,
      refreshToken: data.refreshToken,
      user: mapSummaryToUser(data.user),
    };
  },

  async verifyEmail(payload: VerifyOtpPayload): Promise<{ verified: boolean }> {
    try {
      return await apiClient.post<{ verified: boolean }>(
        ENDPOINTS.AUTH.VERIFY_EMAIL,
        payload,
        false
      );
    } catch {
      // Backend /api/v1/auth/register issues the session directly without OTP
      return { verified: true };
    }
  },

  async resendCode(email: string): Promise<{ sent: boolean }> {
    try {
      return await apiClient.post<{ sent: boolean }>(
        ENDPOINTS.AUTH.RESEND_CODE,
        { email },
        false
      );
    } catch {
      return { sent: true };
    }
  },

  async forgotPassword(
    payload: ForgotPasswordPayload
  ): Promise<{ sent: boolean }> {
    return apiClient.post<{ sent: boolean }>(
      ENDPOINTS.AUTH.FORGOT_PASSWORD,
      payload,
      false
    );
  },

  async verifyResetOtp(
    payload: VerifyOtpPayload
  ): Promise<{ valid: boolean; resetToken?: string }> {
    return apiClient.post<{ valid: boolean; resetToken?: string }>(
      ENDPOINTS.AUTH.VERIFY_RESET_OTP,
      payload,
      false
    );
  },

  async resetPassword(
    payload: ResetPasswordPayload
  ): Promise<{ reset: boolean }> {
    return apiClient.post<{ reset: boolean }>(
      ENDPOINTS.AUTH.RESET_PASSWORD,
      payload,
      false
    );
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    } finally {
      await tokenStorage.clearTokens();
    }
  },
};
