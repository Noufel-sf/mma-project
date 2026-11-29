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

export const FALLBACK_PROVIDER_CHALLENGES: ProviderChallengeItem[] = [
  {
    id: 'ch-201',
    code: '#CH-201',
    title: 'Smart Urban Mobility Optimizer',
    category: 'AI & Robotics',
    description:
      'Design a predictive transit routing engine reducing commuter wait times across high-density urban corridors.',
    requirements:
      'Submit reproducible Python/TypeScript source repo, benchmark report, and 5-minute demo pitch.',
    eligibility: 'Teams up to 4 · CS & AI Grads',
    maxTeamSize: 4,
    startDate: 'Dec 01, 2026',
    endDate: 'Dec 18, 2026',
    firstPrize: '250,000 DZD + Paid 3-Month Engineering Internship',
    secondPrize: '100,000 DZD + Mentorship Track',
    totalBudget: '350,000 DZD',
    status: 'Published',
    teamsCount: 34,
    submissionsCount: 19,
    feePaidDzd: 15000,
    closesLabel: 'Closes Dec 18',
    acceptParticipants: true,
    allowTeamFormation: true,
    allowSubmissionEdits: false,
    certificatesEnabled: true,
    fastTrackInterview: true,
  },
  {
    id: 'ch-204',
    code: '#CH-204',
    title: 'Water Leak Telemetry Sensor',
    category: 'IoT',
    description:
      'Build an embedded sensor pipeline detecting municipal pipe pressure anomalies within 5 seconds.',
    requirements:
      'Provide firmware architecture + cloud alerting webhook + latency evaluation benchmark.',
    eligibility: 'Solo or Teams up to 4',
    maxTeamSize: 4,
    startDate: 'Dec 01, 2026',
    endDate: 'Jan 15, 2027',
    firstPrize: '150,000 DZD + 2 Internships',
    secondPrize: '60,000 DZD',
    totalBudget: '210,000 DZD',
    status: 'Pending',
    teamsCount: 34,
    submissionsCount: 19,
    feePaidDzd: 15000,
    closesLabel: 'Pending Review',
    acceptParticipants: true,
    allowTeamFormation: true,
    allowSubmissionEdits: true,
    certificatesEnabled: true,
    fastTrackInterview: false,
  },
  {
    id: 'ch-208',
    code: '#CH-208',
    title: 'Real-Time Fraud Anomaly Engine',
    category: 'FinTech',
    description:
      'Detect anomalous mobile banking transactions in under 40ms with explainable risk scoring.',
    requirements:
      'Submit REST inference service + confusion matrix on provided anonymized test set.',
    eligibility: 'Teams up to 4',
    maxTeamSize: 4,
    startDate: 'Jan 10, 2027',
    endDate: 'Feb 20, 2027',
    firstPrize: '300,000 DZD',
    secondPrize: '120,000 DZD',
    totalBudget: '420,000 DZD',
    status: 'Draft',
    teamsCount: 0,
    submissionsCount: 0,
    feePaidDzd: 0,
    closesLabel: 'Draft Saved',
    acceptParticipants: true,
    allowTeamFormation: true,
    allowSubmissionEdits: false,
    certificatesEnabled: true,
    fastTrackInterview: true,
  },
];

export const FALLBACK_PROVIDER_SUBMISSIONS: ProviderSubmissionItem[] = [
  {
    id: 'sub-1',
    challengeId: 'ch-201',
    teamName: 'Team Atlas Builders',
    projectTitle: 'Predictive Bus Mesh v2',
    status: 'Scored',
    score: 94,
    summaryText: 'Predictive Bus Mesh v2 · 94 / 100',
    attachmentsLabel: 'Attachments: github_archive.zip (14 MB) · pitch_deck.pdf (3.2 MB)',
    rubric: {
      technicalScore: 38,
      technicalMax: 40,
      architectureScore: 28,
      architectureMax: 30,
      impactScore: 28,
      impactMax: 30,
    },
    feedback: 'Strong benchmark gains (-24% wait time). Clean API docs.',
    categoryTag: 'UI/AI',
  },
  {
    id: 'sub-2',
    challengeId: 'ch-201',
    teamName: 'Team Sahara AI',
    projectTitle: 'Edge Transit Scheduler',
    status: 'Review',
    score: 89,
    summaryText: 'Edge Transit Scheduler · Scoring in progress',
    attachmentsLabel: 'Attachments: edge_scheduler.zip (9.8 MB) · demo_slides.pdf (2.1 MB)',
    rubric: {
      technicalScore: 36,
      technicalMax: 40,
      architectureScore: 26,
      architectureMax: 30,
      impactScore: 27,
      impactMax: 30,
    },
    feedback: 'Low latency edge inference; minor packaging cleanup needed.',
    categoryTag: 'ML',
  },
  {
    id: 'sub-3',
    challengeId: 'ch-201',
    teamName: 'Aymen Belkadi (Solo)',
    projectTitle: 'GTFS Delay Forecaster',
    status: 'Submitted',
    score: 84,
    summaryText: 'GTFS Delay Forecaster · Awaiting review',
    attachmentsLabel: 'Attachments: gtfs_forecaster.zip (6.4 MB) · readme.pdf (1.1 MB)',
    rubric: {
      technicalScore: 34,
      technicalMax: 40,
      architectureScore: 25,
      architectureMax: 30,
      impactScore: 25,
      impactMax: 30,
    },
    feedback: 'Solid baseline pipeline with clean documentation.',
    categoryTag: 'Backend',
  },
];

export const FALLBACK_PROVIDER_NOTIFICATIONS: ProviderNotificationItem[] = [
  {
    id: 'n-1',
    title: 'New Submission Received',
    body: 'Team Atlas Builders uploaded Predictive Bus Mesh v2 to Smart Urban Mobility Optimizer.',
    timeAgo: '2m ago',
    category: 'Submissions',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Challenge Published Live',
    body: 'Admin approved Smart Urban Mobility Optimizer. Solvers can now join and form teams.',
    timeAgo: '1h ago',
    category: 'System',
    unread: true,
  },
  {
    id: 'n-3',
    title: 'Admin Report Update · #REP-109',
    body: 'Your plagiarism report on Submission #442 is now Under Review by Administration.',
    timeAgo: '3h ago',
    category: 'Reports',
    unread: true,
  },
  {
    id: 'n-4',
    title: 'Payment Confirmed · #TX-98412',
    body: '15,000 DZD publication fee settled for Water Leak Telemetry Sensor.',
    timeAgo: 'Yesterday',
    category: 'System',
    unread: false,
  },
];

export const FALLBACK_PROVIDER_REPORTS: ProviderReportItem[] = [
  {
    id: 'rep-109',
    code: '#REP-109',
    category: 'Plagiarism',
    targetReference: 'Submission #442 · Smart Urban Mobility Optimizer',
    details: 'Plagiarism Flag on Submission #442',
    attachmentName: 'plagiarism_diff_442.pdf',
    status: 'Under Review',
    sentAgo: 'Sent 18m ago',
  },
];

export function useProviderDashboardQuery() {
  return useQuery<ProviderDashboardData>({
    queryKey: PROVIDER_QUERY_KEYS.dashboard,
    queryFn: async () => {
      try {
        return await providerService.getDashboard();
      } catch {
        return {
          organizationName: 'TechVision Solutions',
          publishedCount: 5,
          submissionsCount: 48,
          draftsAndReviewCount: 2,
          evaluatedPercent: 68,
          challenges: FALLBACK_PROVIDER_CHALLENGES,
        };
      }
    },
  });
}

export function useProviderChallengesQuery(
  search?: string,
  category?: string,
  status?: string
) {
  return useQuery<ProviderChallengeItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.challenges(search, category, status),
    queryFn: async () => {
      try {
        return await providerService.getChallenges({ search, category, status });
      } catch {
        return FALLBACK_PROVIDER_CHALLENGES.filter((item) => {
          const matchesSearch =
            !search?.trim() ||
            item.title.toLowerCase().includes(search.trim().toLowerCase());
          const matchesCategory =
            !category || category === 'All Types' || item.category === category;
          const matchesStatus =
            !status || status.startsWith('All Status') || item.status === status;
          return matchesSearch && matchesCategory && matchesStatus;
        });
      }
    },
  });
}

export function useProviderChallengeDetailQuery(challengeId: string) {
  return useQuery<ProviderChallengeItem>({
    queryKey: PROVIDER_QUERY_KEYS.challengeDetail(challengeId),
    queryFn: async () => {
      try {
        return await providerService.getChallengeDetail(challengeId);
      } catch {
        return (
          FALLBACK_PROVIDER_CHALLENGES.find((c) => c.id === challengeId) ??
          FALLBACK_PROVIDER_CHALLENGES[0]
        );
      }
    },
  });
}

export function useCreateProviderChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateChallengePayload) => {
      try {
        return await providerService.createChallenge(payload);
      } catch {
        return {
          ...FALLBACK_PROVIDER_CHALLENGES[1],
          id: `ch-${Date.now()}`,
          title: payload.title,
          category: payload.category,
          description: payload.description,
          requirements: payload.requirements,
          eligibility: payload.eligibility,
          startDate: payload.startDate,
          endDate: payload.endDate,
          firstPrize: payload.firstPrize,
          secondPrize: payload.secondPrize,
          status: payload.isDraft ? 'Draft' : 'Pending',
        } satisfies ProviderChallengeItem;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateProviderChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<ProviderChallengeItem>;
    }) => {
      try {
        return await providerService.updateChallenge(id, payload);
      } catch {
        const base =
          FALLBACK_PROVIDER_CHALLENGES.find((c) => c.id === id) ??
          FALLBACK_PROVIDER_CHALLENGES[0];
        return { ...base, ...payload };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateChallengeSettingsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      settings,
    }: {
      id: string;
      settings: {
        acceptParticipants: boolean;
        allowTeamFormation: boolean;
        allowSubmissionEdits: boolean;
      };
    }) => {
      try {
        return await providerService.updateChallengeSettings(id, settings);
      } catch {
        const base =
          FALLBACK_PROVIDER_CHALLENGES.find((c) => c.id === id) ??
          FALLBACK_PROVIDER_CHALLENGES[0];
        return { ...base, ...settings };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function usePayChallengeFeeMutation() {
  const queryClient = useQueryClient();
  return useMutation<PaymentResultResponse, Error, PaymentPayload>({
    mutationFn: async (payload) => {
      try {
        return await providerService.payChallengeFee(payload);
      } catch {
        return {
          status: 'success',
          amountDzd: payload.amountDzd,
          receiptCode: '#TX-98412',
          message: 'Receipt #TX-98412 · Challenge sent to Admin Moderation Queue.',
        };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useProviderSubmissionsQuery(challengeId?: string) {
  return useQuery<ProviderSubmissionItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.submissions(challengeId),
    queryFn: async () => {
      try {
        return await providerService.getSubmissions(challengeId);
      } catch {
        return FALLBACK_PROVIDER_SUBMISSIONS;
      }
    },
  });
}

export function useEvaluateSubmissionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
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
    }) => {
      try {
        return await providerService.evaluateSubmission(submissionId, payload);
      } catch {
        const base =
          FALLBACK_PROVIDER_SUBMISSIONS.find((s) => s.id === submissionId) ??
          FALLBACK_PROVIDER_SUBMISSIONS[0];
        const total =
          payload.technicalScore + payload.architectureScore + payload.impactScore;
        return {
          ...base,
          status: 'Scored' as const,
          score: total,
          feedback: payload.feedback,
        };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useSelectWinnersMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      challengeId,
      winnerSubmissionIds,
    }: {
      challengeId: string;
      winnerSubmissionIds: string[];
    }) => {
      try {
        return await providerService.selectWinners(challengeId, winnerSubmissionIds);
      } catch {
        return { confirmed: true };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useUpdateRewardsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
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
    }) => {
      try {
        return await providerService.updateRewards(challengeId, payload);
      } catch {
        return { saved: true };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['provider'] });
    },
  });
}

export function useProviderNotificationsQuery() {
  return useQuery<ProviderNotificationItem[]>({
    queryKey: PROVIDER_QUERY_KEYS.notifications,
    queryFn: async () => {
      try {
        return await providerService.getNotifications();
      } catch {
        return FALLBACK_PROVIDER_NOTIFICATIONS;
      }
    },
  });
}

export function useMarkNotificationsReadMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      try {
        return await providerService.markAllNotificationsRead();
      } catch {
        return { updated: true };
      }
    },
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
    queryFn: async () => {
      try {
        return await providerService.getReports();
      } catch {
        return FALLBACK_PROVIDER_REPORTS;
      }
    },
  });
}

export function useSubmitProviderReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      category: ProviderReportItem['category'];
      targetReference: string;
      details: string;
      attachmentName?: string;
    }) => {
      try {
        return await providerService.submitReport(payload);
      } catch {
        return {
          id: `rep-${Date.now()}`,
          code: `#REP-${Math.floor(110 + Math.random() * 800)}`,
          category: payload.category,
          targetReference: payload.targetReference,
          details: payload.details,
          attachmentName: payload.attachmentName,
          status: 'Under Review' as const,
          sentAgo: 'Just now',
        };
      }
    },
    onSuccess: (newReport) => {
      queryClient.setQueryData<ProviderReportItem[]>(
        PROVIDER_QUERY_KEYS.reports,
        (old) => (old ? [newReport, ...old] : [newReport])
      );
    },
  });
}
