import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import { User } from '@/store/slices/authSlice';
import {
  ParticipantOnboardingPayload,
  ProviderOnboardingPayload,
  UpdateProfilePayload,
  UserSettingsPayload,
} from '@/services/api/types';

export const profileService = {
  async getMe(): Promise<User> {
    return apiClient.get<User>(ENDPOINTS.USERS.ME);
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<User> {
    return apiClient.patch<User>(ENDPOINTS.USERS.ME, payload);
  },

  async completeParticipantProfile(
    payload: ParticipantOnboardingPayload
  ): Promise<User> {
    return apiClient.put<User>(
      ENDPOINTS.USERS.COMPLETE_PARTICIPANT_PROFILE,
      payload
    );
  },

  async completeProviderProfile(
    payload: ProviderOnboardingPayload
  ): Promise<User> {
    return apiClient.put<User>(
      ENDPOINTS.USERS.COMPLETE_PROVIDER_PROFILE,
      payload
    );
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

  async submitReport(message: string): Promise<{ submitted: boolean }> {
    return apiClient.post<{ submitted: boolean }>(ENDPOINTS.REPORTS.CREATE, {
      message,
    });
  },
};
