import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  EligibleSolverItem,
  ParticipantCertificateItem,
  ParticipantChallengeCard,
  ParticipantHomeData,
  ParticipantNotificationItem,
  ParticipantParticipationItem,
  ParticipantReportItem,
  ParticipantSubmissionItem,
  ParticipantTeamInvitation,
  ParticipantTeamItem,
  participantService,
} from '@/services/api/participantService';

export const PARTICIPANT_QUERY_KEYS = {
  home: ['participant', 'home'] as const,
  challenges: (search?: string, category?: string, rewardType?: string) =>
    ['participant', 'challenges', search ?? '', category ?? '', rewardType ?? ''] as const,
  participations: ['participant', 'participations'] as const,
  teams: ['participant', 'teams'] as const,
  submissions: ['participant', 'submissions'] as const,
  certificates: ['participant', 'certificates'] as const,
  notifications: ['participant', 'notifications'] as const,
  reports: ['participant', 'reports'] as const,
};

export const FALLBACK_PARTICIPANT_CHALLENGES: ParticipantChallengeCard[] = [
  {
    id: 'ch-1',
    title: 'Smart Urban Mobility Optimizer',
    category: 'AI & Data',
    status: 'Published',
    providerName: 'TechVision Solutions',
    deadline: 'Dec 18, 2026',
    reward: '250,000 DZD + Internship',
    teamRange: 'Teams 1–4 Members',
    problemStatement:
      'Design an algorithmic routing engine that predicts urban bus congestion in Algiers and reduces commuter wait times by 20%.',
    deliverables: [
      'Source code repository + API documentation',
      'Evaluation notebook with benchmark metrics',
      '5-slide architecture deck (PDF)',
    ],
    briefFile: 'mobility_brief_v2.pdf (4.2 MB)',
    rules: 'Open to verified Seekers · Max 4/team',
    rewardType: 'Cash Prize',
    timelineFilter: 'This Week',
  },
  {
    id: 'ch-2',
    title: 'Instant QR Merchant Checkout SDK',
    category: 'FinTech',
    status: 'Published',
    providerName: 'CIB Innovation Lab',
    deadline: 'Jan 05, 2027',
    reward: '180,000 DZD + Internship',
    teamRange: 'Solo or Teams 1–4',
    problemStatement:
      'Build an offline-resilient mobile QR payment verification SDK supporting instant merchant settlement.',
    deliverables: [
      'TypeScript/Kotlin SDK package',
      'Offline queue test suite',
      'Security audit checklist',
    ],
    briefFile: 'qr_checkout_spec.pdf (2.8 MB)',
    rules: 'Open to verified Seekers · Max 4/team',
    rewardType: 'Internship',
    timelineFilter: 'This Month',
  },
  {
    id: 'ch-3',
    title: 'Clean Energy Microgrid Balancer',
    category: 'CleanTech',
    status: 'Published',
    providerName: 'Sahara Grid DZ',
    deadline: 'Jan 22, 2027',
    reward: '200,000 DZD + Certificate',
    teamRange: 'Teams 1–4 Members',
    problemStatement:
      'Predict solar battery load balancing across desert microgrids with sub-minute forecasting.',
    deliverables: [
      'Forecasting model & API',
      'Simulation dashboard',
    ],
    briefFile: 'microgrid_data.zip (9.1 MB)',
    rules: 'Open to verified Seekers · Max 4/team',
    rewardType: 'Certificate',
    timelineFilter: 'Published',
  },
];

export const FALLBACK_PARTICIPATIONS: ParticipantParticipationItem[] = [
  {
    id: 'part-1',
    challengeId: 'ch-1',
    category: 'AI & Data',
    status: 'Published',
    title: 'Smart Urban Mobility Optimizer',
    meta: 'Team: Atlas Builders · Due Dec 18',
    rewardStatus: 'In Progress',
    cta: 'Submit Work',
  },
  {
    id: 'part-2',
    challengeId: 'ch-2',
    category: 'FinTech',
    status: 'Published',
    title: 'Instant QR Merchant Checkout SDK',
    meta: 'Solo Entry · Submitted Nov 20',
    rewardStatus: 'Under Review',
    cta: 'View Status',
  },
  {
    id: 'part-3',
    challengeId: 'ch-3',
    category: 'HealthTech',
    status: 'Closed',
    title: 'Patient Triage Voice Assistant',
    meta: 'Team: MedMind · Scored 94/100',
    rewardStatus: 'Winner #1',
    cta: 'View Result',
  },
];

export const FALLBACK_TEAMS: ParticipantTeamItem[] = [
  {
    id: 'team-1',
    name: 'Atlas Builders',
    challengeTitle: 'Challenge: Smart Urban Mobility Optimizer',
    role: 'Team Lead',
    membersSummary: '4 Members · Submission Draft Ready',
    members: [
      { id: 'm1', name: 'Amina Benali (You)', role: 'Team Lead · UI/UX' },
      { id: 'm2', name: 'Karim Mansouri', role: 'ML Engineer' },
      { id: 'm3', name: 'Sara Belkacem', role: 'Backend & Redis' },
      { id: 'm4', name: 'Mehdi Rahmani', role: 'Mobile Flutter' },
    ],
    submissionStatus: 'Submitted',
    lastActivity: 'Last activity: Mehdi uploaded architecture_v2.pdf 1h ago.',
  },
  {
    id: 'team-2',
    name: 'MedMind AI',
    challengeTitle: 'Challenge: Patient Triage Voice Assistant',
    role: 'Member',
    membersSummary: '3 Members · Final Submission Scored',
    members: [
      { id: 'm1', name: 'Amina Benali (You)', role: 'Product & NLP' },
      { id: 'm5', name: 'Yasmine Haddad', role: 'Team Lead · Speech ML' },
      { id: 'm6', name: 'Bilal Kaci', role: 'Backend API' },
    ],
    submissionStatus: 'Scored',
    lastActivity: 'Final evaluation published: 94 / 100 (1st Place Winner!).',
  },
];

export const FALLBACK_INVITATION: ParticipantTeamInvitation = {
  id: 'inv-1',
  teamName: 'Quantum Route',
  inviterName: 'Yacine Khelifi',
  challengeTitle: 'Instant QR Merchant Checkout SDK',
  spotsLabel: '2 Spots Open',
  membersSummary: '2 / 4 Members · Deadline Jan 05, 2027',
  deadlineLabel: 'Deadline Jan 05, 2027',
};

export const FALLBACK_ELIGIBLE_SOLVERS: EligibleSolverItem[] = [
  { id: 's1', name: 'Nour El Houda', skills: 'Data Science · Python · PyTorch', invited: false },
  { id: 's2', name: 'Riad Toumi', skills: 'Node.js · PostgreSQL · Docker', invited: true },
  { id: 's3', name: 'Lina Boudiaf', skills: 'Product Design · Prototyping', invited: false },
];

export const FALLBACK_PARTICIPANT_SUBMISSIONS: ParticipantSubmissionItem[] = [
  {
    id: 'psub-1',
    challengeId: 'ch-1',
    title: 'Predictive Bus Mesh v2',
    challengeName: 'Smart Urban Mobility',
    subtitle: 'Smart Urban Mobility · Dec 14, 2026',
    repoUrl: 'https://github.com/atlas-builders/bus-mesh',
    summary: 'Cuts Algiers bus wait time by 24% via Graph ML',
    status: 'Submitted',
  },
  {
    id: 'psub-2',
    challengeId: 'ch-3',
    title: 'Voice Triage NLP Model',
    challengeName: 'Patient Triage Voice Assistant · MedLink DZ',
    subtitle: 'Patient Triage Voice Assistant · Winner #1',
    repoUrl: 'https://github.com/medmind-ai/voice-triage',
    summary: 'Bilingual Arabic/French voice recognition for hospital triage.',
    status: 'Winner',
    score: 94,
    awardText: 'Award: 180,000 DZD + Verified Certificate',
    judgeFeedback:
      '“Exceptional bilingual Arabic/French voice recognition accuracy under hospital noise conditions. Clean architecture.” — Jury Chair, MedLink',
  },
  {
    id: 'psub-3',
    challengeId: 'ch-2',
    title: 'QR Offline Ledger Sync',
    challengeName: 'Instant QR Checkout',
    subtitle: 'Instant QR Checkout · Revision Requested',
    repoUrl: 'https://github.com/amina-benali/qr-sync',
    summary: 'Offline-first merchant QR ledger synchronization.',
    status: 'Rejected',
  },
];

export const FALLBACK_CERTIFICATES: ParticipantCertificateItem[] = [
  {
    id: 'cert-1',
    title: '1st Place Winner Certificate',
    issuerAndChallenge: 'MedLink DZ · Patient Triage Voice Assistant',
    issuedLabel: 'Issued Nov 18, 2026 · ID #P43-8821',
  },
  {
    id: 'cert-2',
    title: 'Verified Finalist Distinction',
    issuerAndChallenge: 'TechVision Solutions · Urban Mobility Track',
    issuedLabel: 'Issued Sep 04, 2026 · ID #P43-7410',
  },
];

export const FALLBACK_PARTICIPANT_NOTIFICATIONS: ParticipantNotificationItem[] = [
  {
    id: 'pn-1',
    title: 'Team Invitation Received',
    body: 'Yacine Khelifi invited you to Quantum Route for Instant QR Merchant Checkout SDK.',
    timeAgo: '5m ago',
    category: 'Teams',
    unread: true,
  },
  {
    id: 'pn-2',
    title: 'Evaluation Result Published',
    body: 'Team MedMind AI scored 94/100 (1st Place Winner!) on Patient Triage Voice Assistant.',
    timeAgo: '2h ago',
    category: 'Results',
    unread: true,
  },
  {
    id: 'pn-3',
    title: 'Report Sent to Admin · #REP-110',
    body: 'Your Scoring Dispute #REP-110 was received by Administration for moderation review.',
    timeAgo: '5h ago',
    category: 'Reports',
    unread: true,
  },
  {
    id: 'pn-4',
    title: 'Deadline Reminder · 3 Days Left',
    body: 'Smart Urban Mobility Optimizer closes Dec 18, 2026 at 23:59.',
    timeAgo: 'Yesterday',
    category: 'Results',
    unread: false,
  },
];

export const FALLBACK_PARTICIPANT_REPORTS: ParticipantReportItem[] = [
  {
    id: 'prep-110',
    code: '#REP-110',
    category: 'Scoring Dispute',
    targetChallenge: 'Challenge #CH-184 · Instant QR Merchant SDK',
    details: 'Scoring Dispute on Challenge #CH-184',
    attachmentName: 'benchmark_proof.pdf',
    status: 'Pending Review',
    sentAgo: 'Sent 4m ago',
  },
];

export function useParticipantHomeQuery() {
  return useQuery<ParticipantHomeData>({
    queryKey: PARTICIPANT_QUERY_KEYS.home,
    queryFn: async () => {
      try {
        return await participantService.getHome();
      } catch {
        return {
          profileCompletion: 85,
          joinedCount: 3,
          bestScore: '92/100',
          upcomingDeadlineTitle: 'Upcoming Deadline · 3 days left',
          upcomingDeadlineDesc:
            'Smart Urban Mobility Optimizer — Team Atlas Builders draft is 80% complete.',
          featuredTeam: FALLBACK_TEAMS[0],
          pendingInvitation: FALLBACK_INVITATION,
          recommendedChallenge: FALLBACK_PARTICIPANT_CHALLENGES[0],
        };
      }
    },
  });
}

export function useParticipantChallengesQuery(
  search?: string,
  category?: string,
  rewardType?: string
) {
  return useQuery<ParticipantChallengeCard[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.challenges(search, category, rewardType),
    queryFn: async () => {
      try {
        return await participantService.getChallenges({ search, category, rewardType });
      } catch {
        return FALLBACK_PARTICIPANT_CHALLENGES.filter((item) => {
          const matchesSearch =
            !search?.trim() ||
            item.title.toLowerCase().includes(search.trim().toLowerCase()) ||
            item.category.toLowerCase().includes(search.trim().toLowerCase());
          const matchesCategory =
            !category || category === 'All' || item.category === category;
          const matchesReward = !rewardType || item.rewardType === rewardType;
          return matchesSearch && matchesCategory && matchesReward;
        });
      }
    },
  });
}

export function useParticipantParticipationsQuery() {
  return useQuery<ParticipantParticipationItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.participations,
    queryFn: async () => {
      try {
        return await participantService.getParticipations();
      } catch {
        return FALLBACK_PARTICIPATIONS;
      }
    },
  });
}

export function useParticipantTeamsQuery() {
  return useQuery<ParticipantTeamItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.teams,
    queryFn: async () => {
      try {
        return await participantService.getTeams();
      } catch {
        return FALLBACK_TEAMS;
      }
    },
  });
}

export function useJoinParticipantChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      challengeId,
      mode,
      teamId,
    }: {
      challengeId: string;
      mode: 'solo' | 'team';
      teamId?: string;
    }) => {
      try {
        return await participantService.joinChallenge(challengeId, mode, teamId);
      } catch {
        return { joined: true };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participant'] });
    },
  });
}

export function useCreateTeamMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      name: string;
      challengeTitle: string;
      capacity: string;
      bio: string;
    }) => {
      try {
        return await participantService.createTeam(payload);
      } catch {
        return {
          ...FALLBACK_TEAMS[0],
          id: `team-${Date.now()}`,
          name: payload.name,
          challengeTitle: `Challenge: ${payload.challengeTitle}`,
          membersSummary: `1 Member · ${payload.capacity}`,
        };
      }
    },
    onSuccess: (created) => {
      queryClient.setQueryData<ParticipantTeamItem[]>(
        PARTICIPANT_QUERY_KEYS.teams,
        (old) => (old ? [created, ...old] : [created])
      );
    },
  });
}

export function useParticipantSubmissionsQuery() {
  return useQuery<ParticipantSubmissionItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.submissions,
    queryFn: async () => {
      try {
        return await participantService.getSubmissions();
      } catch {
        return FALLBACK_PARTICIPANT_SUBMISSIONS;
      }
    },
  });
}

export function useSubmitSolutionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      challengeId: string;
      title: string;
      repoUrl: string;
      summary: string;
      isDraft: boolean;
    }) => {
      try {
        return await participantService.submitSolution(payload);
      } catch {
        return {
          id: `psub-${Date.now()}`,
          challengeId: payload.challengeId,
          title: payload.title,
          challengeName: 'Smart Urban Mobility Optimizer',
          subtitle: payload.isDraft ? 'Draft Saved' : 'Smart Urban Mobility · Just now',
          repoUrl: payload.repoUrl,
          summary: payload.summary,
          status: 'Submitted' as const,
        };
      }
    },
    onSuccess: (created) => {
      queryClient.setQueryData<ParticipantSubmissionItem[]>(
        PARTICIPANT_QUERY_KEYS.submissions,
        (old) => (old ? [created, ...old] : [created])
      );
    },
  });
}

export function useUpdateParticipantSubmissionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      submissionId,
      payload,
    }: {
      submissionId: string;
      payload: { title: string; repoUrl: string; changeNotes: string };
    }) => {
      try {
        return await participantService.updateSubmission(submissionId, payload);
      } catch {
        const base =
          FALLBACK_PARTICIPANT_SUBMISSIONS.find((s) => s.id === submissionId) ??
          FALLBACK_PARTICIPANT_SUBMISSIONS[0];
        return { ...base, title: payload.title, repoUrl: payload.repoUrl };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participant'] });
    },
  });
}

export function useParticipantCertificatesQuery() {
  return useQuery<ParticipantCertificateItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.certificates,
    queryFn: async () => {
      try {
        return await participantService.getCertificates();
      } catch {
        return FALLBACK_CERTIFICATES;
      }
    },
  });
}

export function useParticipantNotificationsQuery() {
  return useQuery<ParticipantNotificationItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.notifications,
    queryFn: async () => {
      try {
        return await participantService.getNotifications();
      } catch {
        return FALLBACK_PARTICIPANT_NOTIFICATIONS;
      }
    },
  });
}

export function useMarkParticipantNotificationsReadMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      try {
        return await participantService.markAllNotificationsRead();
      } catch {
        return { updated: true };
      }
    },
    onSuccess: () => {
      queryClient.setQueryData<ParticipantNotificationItem[]>(
        PARTICIPANT_QUERY_KEYS.notifications,
        (old) => (old ? old.map((item) => ({ ...item, unread: false })) : old)
      );
    },
  });
}

export function useParticipantReportsQuery() {
  return useQuery<ParticipantReportItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.reports,
    queryFn: async () => {
      try {
        return await participantService.getReports();
      } catch {
        return FALLBACK_PARTICIPANT_REPORTS;
      }
    },
  });
}

export function useSubmitParticipantReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      category: ParticipantReportItem['category'];
      targetChallenge: string;
      details: string;
      attachmentName?: string;
    }) => {
      try {
        return await participantService.submitReport(payload);
      } catch {
        return {
          id: `prep-${Date.now()}`,
          code: `#REP-${Math.floor(111 + Math.random() * 800)}`,
          category: payload.category,
          targetChallenge: payload.targetChallenge,
          details: payload.details,
          attachmentName: payload.attachmentName,
          status: 'Pending Review' as const,
          sentAgo: 'Just now',
        };
      }
    },
    onSuccess: (created) => {
      queryClient.setQueryData<ParticipantReportItem[]>(
        PARTICIPANT_QUERY_KEYS.reports,
        (old) => (old ? [created, ...old] : [created])
      );
    },
  });
}
