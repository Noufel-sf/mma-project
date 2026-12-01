import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CreateChallengePayload,
  PaymentPayload,
  PaymentResultResponse,
  ProviderChallengeItem,
  ProviderDashboardData,
  ProviderNotificationItem,
  ProviderReportItem,
  ProviderSubmissionItem,
  providerService,
} from '@/services/api/providerService';

export const PROVIDER_QUERY_KEYS = {
  dashboard: ['provider', 'dashboard'] as const,
  challenges: (search?: string, category?: string, status?: string) =>
    ['provider', 'challenges', search ?? '', category ?? '', status ?? ''] as const,
  challengeDetail: (id: string) => ['provider', 'challenge', id] as const,
  submissions: (challengeId?: string) =>
    ['provider', 'submissions', challengeId ?? 'all'] as const,
  notifications: ['provider', 'notifications'] as const,
  reports: ['provider', 'reports'] as const,
};

export function useProviderDashboardQuery() {
  return useQuery<ProviderDashboardData>({
    queryKey: PROVIDER_QUERY_KEYS.dashboard,
    queryFn: () => providerService.getDashboard(),
  });
}

export function useProviderChallengesQuery(
  search?: string,
  category?: string,
  status?: string
) {
  return useQuery<ProviderChallengeItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.challenges(search, category, status),
    queryFn: () => providerService.getChallenges({ search, category, status }),
  });
}

export function useProviderChallengeDetailQuery(challengeId: string) {
  return useQuery<ProviderChallengeItem>({
    queryKey: PROVIDER_QUERY_KEYS.challengeDetail(challengeId),
    queryFn: () => providerService.getChallengeDetail(challengeId),
    enabled: Boolean(challengeId),
  });
}

export function useCreateProviderChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateChallengePayload) =>
      providerService.createChallenge(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateProviderChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<ProviderChallengeItem>;
    }) => providerService.updateChallenge(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateChallengeSettingsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      settings,
    }: {
      id: string;
      settings: {
        acceptParticipants: boolean;
        allowTeamFormation: boolean;
        allowSubmissionEdits: boolean;
      };
    }) => providerService.updateChallengeSettings(id, settings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function usePayChallengeFeeMutation() {
  const queryClient = useQueryClient();
  return useMutation<PaymentResultResponse, Error, PaymentPayload>({
    mutationFn: (payload) => providerService.payChallengeFee(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useProviderSubmissionsQuery(challengeId?: string) {
  return useQuery<ProviderSubmissionItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.submissions(challengeId),
    queryFn: () => providerService.getSubmissions(challengeId),
  });
}

export function useEvaluateSubmissionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      submissionId,
      payload,
    }: {
      submissionId: string;
      payload: {
        technicalScore: number;
        architectureScore: number;
        impactScore: number;
        feedback: string;
      };
    }) => providerService.evaluateSubmission(submissionId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useSelectWinnersMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      challengeId,
      winnerSubmissionIds,
    }: {
      challengeId: string;
      winnerSubmissionIds: string[];
    }) => providerService.selectWinners(challengeId, winnerSubmissionIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateRewardsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      challengeId,
      payload,
    }: {
      challengeId: string;
      payload: {
        firstPrize: string;
        secondPrize: string;
        autoGenerateCertificates: boolean;
        internshipSlots: number;
      };
    }) => providerService.updateRewards(challengeId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useProviderNotificationsQuery() {
  return useQuery<ProviderNotificationItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.notifications,
    queryFn: () => providerService.getNotifications(),
  });
}

export function useMarkNotificationsReadMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => providerService.markAllNotificationsRead(),
    onSuccess: () => {
      queryClient.setQueryData<ProviderNotificationItem[]>(
        PROVIDER_QUERY_KEYS.notifications,
        (old) => (old ? old.map((item) => ({ ...item, unread: false })) : old)
      );
    },
  });
}

export function useProviderReportsQuery() {
  return useQuery<ProviderReportItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.reports,
    queryFn: () => providerService.getReports(),
  });
}

export function useSubmitProviderReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      category: ProviderReportItem['category'];
      targetReference: string;
      details: string;
      attachmentName?: string;
    }) => providerService.submitReport(payload),
    onSuccess: (newReport) => {
      queryClient.setQueryData<ProviderReportItem[]>(
        PROVIDER_QUERY_KEYS.reports,
        (old) => (old ? [newReport, ...old] : [newReport])
      );
    },
  });
}
