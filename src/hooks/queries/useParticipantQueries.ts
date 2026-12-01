import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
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
import { TeamMemberDto } from '@/services/api/swaggerTypes';

export const PARTICIPANT_QUERY_KEYS = {
  home: ['participant', 'home'] as const,
  challenges: (search?: string, category?: string, rewardType?: string) =>
    ['participant', 'challenges', search ?? '', category ?? '', rewardType ?? ''] as const,
  participations: ['participant', 'participations'] as const,
  teams: ['participant', 'teams'] as const,
  teamMembers: (teamId: string) => ['participant', 'teamMembers', teamId] as const,
  invitations: ['participant', 'invitations'] as const,
  submissions: ['participant', 'submissions'] as const,
  certificates: ['participant', 'certificates'] as const,
  notifications: ['participant', 'notifications'] as const,
  reports: ['participant', 'reports'] as const,
};

export function useParticipantHomeQuery() {
  return useQuery<ParticipantHomeData>({
    queryKey: PARTICIPANT_QUERY_KEYS.home,
    queryFn: () => participantService.getHome(),
  });
}

export function useParticipantChallengesQuery(
  search?: string,
  category?: string,
  rewardType?: string
) {
  return useQuery<ParticipantChallengeCard[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.challenges(search, category, rewardType),
    queryFn: () => participantService.getChallenges({ search, category, rewardType }),
  });
}

export function useParticipantParticipationsQuery() {
  return useQuery<ParticipantParticipationItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.participations,
    queryFn: () => participantService.getParticipations(),
  });
}

export function useParticipantTeamsQuery() {
  return useQuery<ParticipantTeamItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.teams,
    queryFn: () => participantService.getTeams(),
  });
}

export function useTeamMembersQuery(teamId: string) {
  return useQuery<TeamMemberDto[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.teamMembers(teamId),
    queryFn: () => participantService.getTeamMembers(teamId),
    enabled: Boolean(teamId),
  });
}

export function useInviteTeamMemberMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ teamId, email }: { teamId: string; email: string }) =>
      participantService.inviteMember(teamId, email),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: PARTICIPANT_QUERY_KEYS.teamMembers(variables.teamId),
      });
      queryClient.invalidateQueries({
        queryKey: PARTICIPANT_QUERY_KEYS.invitations,
      });
    },
  });
}

export function useParticipantInvitationsQuery() {
  return useQuery<ParticipantTeamInvitation[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.invitations,
    queryFn: () => participantService.getInvitations(),
  });
}

export function useRespondInvitationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ teamId, accept }: { teamId: string; accept: boolean }) =>
      participantService.respondInvitation(teamId, accept),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PARTICIPANT_QUERY_KEYS.invitations });
      queryClient.invalidateQueries({ queryKey: PARTICIPANT_QUERY_KEYS.teams });
      queryClient.invalidateQueries({ queryKey: PARTICIPANT_QUERY_KEYS.home });
    },
  });
}

export function useJoinParticipantChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      challengeId,
      mode,
      teamId,
    }: {
      challengeId: string;
      mode: 'solo' | 'team';
      teamId?: string;
    }) => participantService.joinChallenge(challengeId, mode, teamId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participant'] });
    },
  });
}

export function useCreateTeamMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      name: string;
      challengeTitle: string;
      capacity: string;
      bio: string;
    }) => participantService.createTeam(payload),
    onSuccess: (created) => {
      queryClient.setQueryData<ParticipantTeamItem[]>(
        PARTICIPANT_QUERY_KEYS.teams,
        (old) => (old ? [created, ...old] : [created])
      );
    },
  });
}

export function useParticipantSubmissionsQuery(challengeId?: string) {
  return useQuery<ParticipantSubmissionItem[]>({
    queryKey: [...PARTICIPANT_QUERY_KEYS.submissions, challengeId ?? ''],
    queryFn: () => participantService.getSubmissions(challengeId),
  });
}

export function useSubmitSolutionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      challengeId: string;
      title: string;
      repoUrl: string;
      summary: string;
      isDraft: boolean;
      teamId?: string;
    }) => participantService.submitSolution(payload),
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
    mutationFn: ({
      submissionId,
      payload,
    }: {
      submissionId: string;
      payload: { title: string; repoUrl: string; changeNotes: string };
    }) => participantService.updateSubmission(submissionId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['participant'] });
    },
  });
}

export function useParticipantCertificatesQuery() {
  return useQuery<ParticipantCertificateItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.certificates,
    queryFn: () => participantService.getCertificates(),
  });
}

export function useParticipantNotificationsQuery() {
  return useQuery<ParticipantNotificationItem[]>({
    queryKey: PARTICIPANT_QUERY_KEYS.notifications,
    queryFn: () => participantService.getNotifications(),
  });
}

export function useMarkParticipantNotificationsReadMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => participantService.markAllNotificationsRead(),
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
    queryFn: () => participantService.getReports(),
  });
}

export function useSubmitParticipantReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      category: ParticipantReportItem['category'];
      targetChallenge: string;
      details: string;
      attachmentName?: string;
    }) => participantService.submitReport(payload),
    onSuccess: (created) => {
      queryClient.setQueryData<ParticipantReportItem[]>(
        PARTICIPANT_QUERY_KEYS.reports,
        (old) => (old ? [created, ...old] : [created])
      );
    },
  });
}
