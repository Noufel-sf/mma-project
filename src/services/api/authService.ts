import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import { tokenStorage } from '@/services/storage/tokenStorage';
import {
  AuthResponse,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from '@/services/api/types';

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>(
      ENDPOINTS.AUTH.LOGIN,
      payload,
      false
    );
    await tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>(
      ENDPOINTS.AUTH.REGISTER,
      payload,
      false
    );
    if (data.accessToken) {
      await tokenStorage.setTokens(data.accessToken, data.refreshToken);
    }
    return data;
  },

  async verifyEmail(payload: VerifyOtpPayload): Promise<{ verified: boolean }> {
    return apiClient.post<{ verified: boolean }>(
      ENDPOINTS.AUTH.VERIFY_EMAIL,
      payload,
      false
    );
  },

  async resendCode(email: string): Promise<{ sent: boolean }> {
    return apiClient.post<{ sent: boolean }>(
      ENDPOINTS.AUTH.RESEND_CODE,
      { email },
      false
    );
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
