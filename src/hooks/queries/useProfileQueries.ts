import { useMutation, useQuery } from '@tanstack/react-query';
import { profileService } from '@/services/api/profileService';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updatePreferences, updateProfile } from '@/store/slices/authSlice';
import { queryClient } from '@/services/queryClient';
import {
  ParticipantOnboardingPayload,
  ProviderOnboardingPayload,
  UpdateProfilePayload,
  UserSettingsPayload,
} from '@/services/api/types';

export const profileKeys = {
  me: ['profile', 'me'] as const,
};

export function useProfileQuery() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return useQuery({
    queryKey: profileKeys.me,
    queryFn: () => profileService.getMe(),
    enabled: isAuthenticated,
  });
}

export function useUpdateProfileMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) =>
      profileService.updateProfile(payload),
    onSuccess: (updatedUser) => {
      dispatch(updateProfile(updatedUser));
      queryClient.setQueryData(profileKeys.me, updatedUser);
    },
  });
}

export function useCompleteParticipantMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: ParticipantOnboardingPayload) =>
      profileService.completeParticipantProfile(payload),
    onSuccess: (updatedUser) => {
      dispatch(updateProfile(updatedUser));
      queryClient.setQueryData(profileKeys.me, updatedUser);
    },
  });
}

export function useCompleteProviderMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: ProviderOnboardingPayload) =>
      profileService.completeProviderProfile(payload),
    onSuccess: (updatedUser) => {
      dispatch(updateProfile(updatedUser));
      queryClient.setQueryData(profileKeys.me, updatedUser);
    },
  });
}

export function useUpdateSettingsMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: UserSettingsPayload) =>
      profileService.updateSettings(payload),
    onSuccess: (_data, variables) => {
      dispatch(updatePreferences(variables));
    },
  });
}
