import { apiClient } from '@/services/api/client';
import {
  mapSummaryToUser,
  mapUserRoleToBackendRole,
} from '@/services/api/authService';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  RewardGrantDto,
  SwaggerAuthResponse,
  UserSummaryResponse,
} from '@/services/api/swaggerTypes';
import { User, UserRole } from '@/store/slices/authSlice';
import {
  ParticipantOnboardingPayload,
  ProviderOnboardingPayload,
  UpdateProfilePayload,
  UserSettingsPayload,
} from '@/services/api/types';

export const profileService = {
  async getMe(): Promise<User> {
    const raw = await apiClient.get<UserSummaryResponse>(ENDPOINTS.ME.PROFILE);
    return mapSummaryToUser(raw);
  },

  async enableRole(role: UserRole): Promise<User> {
    const res = await apiClient.post<SwaggerAuthResponse>(ENDPOINTS.ME.ROLES, {
      role: mapUserRoleToBackendRole(role),
    });
    return mapSummaryToUser(res.user);
  },

  async getMyRewards(): Promise<RewardGrantDto[]> {
    return apiClient.get<RewardGrantDto[]>(ENDPOINTS.ME.REWARDS);
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<User> {
    const raw = await apiClient.patch<UserSummaryResponse>(
      ENDPOINTS.USERS.ME,
      payload
    );
    return mapSummaryToUser(raw);
  },

  async completeParticipantProfile(
    payload: ParticipantOnboardingPayload
  ): Promise<User> {
    try {
      return await apiClient.put<User>(
        ENDPOINTS.USERS.COMPLETE_PARTICIPANT_PROFILE,
        payload
      );
    } catch {
      return this.enableRole('seeker');
    }
  },

  async completeProviderProfile(
    payload: ProviderOnboardingPayload
  ): Promise<User> {
    try {
      return await apiClient.put<User>(
        ENDPOINTS.USERS.COMPLETE_PROVIDER_PROFILE,
        payload
      );
    } catch {
      return this.enableRole('provider');
    }
  },

  async updateSettings(payload: UserSettingsPayload): Promise<UserSettingsPayload> {
    return apiClient.patch<UserSettingsPayload>(
      ENDPOINTS.USERS.SETTINGS,
      payload
    );
  },

  async requestDeletion(): Promise<{ requested: boolean }> {
    return apiClient.post<{ requested: boolean }>(
      ENDPOINTS.USERS.DELETE_REQUEST
    );
  },

  async submitReport(
    message: string,
    targetType: 'CHALLENGE' | 'SOLUTION' | 'USER' = 'CHALLENGE',
    targetId = 'general'
  ): Promise<{ submitted: boolean }> {
    await apiClient.post(ENDPOINTS.REPORTS.CREATE, {
      targetType,
      targetId,
      reason: message,
    });
    return { submitted: true };
  },
};
