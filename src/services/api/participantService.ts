import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';

export interface ParticipantChallengeCard {
  id: string;
  title: string;
  category: string;
  status: string;
  providerName: string;
  deadline: string;
  reward: string;
  teamRange: string;
  problemStatement: string;
  deliverables: string[];
  briefFile: string;
  rules: string;
  rewardType: 'Cash Prize' | 'Internship' | 'Certificate';
  timelineFilter: 'This Week' | 'This Month' | 'Published';
}

export interface ParticipantParticipationItem {
  id: string;
  challengeId: string;
  category: string;
  status: 'Published' | 'Closed';
  title: string;
  meta: string;
  rewardStatus: string;
  cta: 'Submit Work' | 'View Status' | 'View Result';
}

export interface ParticipantTeamMember {
  id: string;
  name: string;
  role: string;
}

export interface ParticipantTeamItem {
  id: string;
  name: string;
  challengeTitle: string;
  role: string;
  membersSummary: string;
  members: ParticipantTeamMember[];
  submissionStatus: 'Submitted' | 'Draft' | 'Scored';
  lastActivity: string;
}

export interface ParticipantTeamInvitation {
  id: string;
  teamName: string;
  inviterName: string;
  challengeTitle: string;
  spotsLabel: string;
  membersSummary: string;
  deadlineLabel: string;
}

export interface EligibleSolverItem {
  id: string;
  name: string;
  skills: string;
  invited: boolean;
}

export interface ParticipantSubmissionItem {
  id: string;
  challengeId: string;
  title: string;
  challengeName: string;
  subtitle: string;
  repoUrl: string;
  summary: string;
  status: 'Submitted' | 'Winner' | 'Rejected';
  score?: number;
  awardText?: string;
  judgeFeedback?: string;
}

export interface ParticipantCertificateItem {
  id: string;
  title: string;
  issuerAndChallenge: string;
  issuedLabel: string;
}

export interface ParticipantNotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  category: 'Teams' | 'Results' | 'Reports';
  unread: boolean;
}

export interface ParticipantReportItem {
  id: string;
  code: string;
  category: 'Scoring Dispute' | 'Unfair Rules' | 'Spam / Abuse' | 'Bug';
  targetChallenge: string;
  details: string;
  attachmentName?: string;
  status: 'Pending Review' | 'Resolved';
  sentAgo: string;
}

export interface ParticipantHomeData {
  profileCompletion: number;
  joinedCount: number;
  bestScore: string;
  upcomingDeadlineTitle: string;
  upcomingDeadlineDesc: string;
  featuredTeam: ParticipantTeamItem;
  pendingInvitation: ParticipantTeamInvitation;
  recommendedChallenge: ParticipantChallengeCard;
}

export const participantService = {
  async getHome(): Promise<ParticipantHomeData> {
    return apiClient.get<ParticipantHomeData>(ENDPOINTS.PARTICIPANT.HOME);
  },

  async getChallenges(params?: {
    search?: string;
    category?: string;
    rewardType?: string;
  }): Promise<ParticipantChallengeCard[]> {
    const query = new URLSearchParams();
    if (params?.search?.trim()) query.append('search', params.search.trim());
    if (params?.category && params.category !== 'All') {
      query.append('category', params.category);
    }
    if (params?.rewardType) query.append('rewardType', params.rewardType);
    const qs = query.toString();
    return apiClient.get<ParticipantChallengeCard[]>(
      qs ? `${ENDPOINTS.PARTICIPANT.CHALLENGES}?${qs}` : ENDPOINTS.PARTICIPANT.CHALLENGES
    );
  },

  async joinChallenge(
    challengeId: string,
    mode: 'solo' | 'team',
    teamId?: string
  ): Promise<{ joined: boolean }> {
    return apiClient.post<{ joined: boolean }>(
      ENDPOINTS.PARTICIPANT.JOIN_CHALLENGE(challengeId),
      { mode, teamId }
    );
  },

  async getParticipations(): Promise<ParticipantParticipationItem[]> {
    return apiClient.get<ParticipantParticipationItem[]>(
      ENDPOINTS.PARTICIPANT.PARTICIPATIONS
    );
  },

  async getTeams(): Promise<ParticipantTeamItem[]> {
    return apiClient.get<ParticipantTeamItem[]>(ENDPOINTS.PARTICIPANT.TEAMS);
  },

  async createTeam(payload: {
    name: string;
    challengeTitle: string;
    capacity: string;
    bio: string;
  }): Promise<ParticipantTeamItem> {
    return apiClient.post<ParticipantTeamItem>(ENDPOINTS.PARTICIPANT.TEAMS, payload);
  },

  async inviteMember(teamId: string, solverId: string): Promise<{ invited: boolean }> {
    return apiClient.post<{ invited: boolean }>(
      ENDPOINTS.PARTICIPANT.INVITE_MEMBER(teamId),
      { solverId }
    );
  },

  async respondInvitation(
    inviteId: string,
    accept: boolean
  ): Promise<{ accepted: boolean }> {
    return apiClient.post<{ accepted: boolean }>(
      ENDPOINTS.PARTICIPANT.RESPOND_INVITATION(inviteId),
      { accept }
    );
  },

  async getSubmissions(): Promise<ParticipantSubmissionItem[]> {
    return apiClient.get<ParticipantSubmissionItem[]>(
      ENDPOINTS.PARTICIPANT.SUBMISSIONS
    );
  },

  async submitSolution(payload: {
    challengeId: string;
    title: string;
    repoUrl: string;
    summary: string;
    isDraft: boolean;
  }): Promise<ParticipantSubmissionItem> {
    return apiClient.post<ParticipantSubmissionItem>(
      ENDPOINTS.PARTICIPANT.SUBMISSIONS,
      payload
    );
  },

  async updateSubmission(
    submissionId: string,
    payload: { title: string; repoUrl: string; changeNotes: string }
  ): Promise<ParticipantSubmissionItem> {
    return apiClient.patch<ParticipantSubmissionItem>(
      ENDPOINTS.PARTICIPANT.SUBMISSION_DETAIL(submissionId),
      payload
    );
  },

  async getCertificates(): Promise<ParticipantCertificateItem[]> {
    return apiClient.get<ParticipantCertificateItem[]>(
      ENDPOINTS.PARTICIPANT.CERTIFICATES
    );
  },

  async getNotifications(): Promise<ParticipantNotificationItem[]> {
    return apiClient.get<ParticipantNotificationItem[]>(
      ENDPOINTS.PARTICIPANT.NOTIFICATIONS
    );
  },

  async markAllNotificationsRead(): Promise<{ updated: boolean }> {
    return apiClient.post<{ updated: boolean }>(
      ENDPOINTS.PARTICIPANT.NOTIFICATIONS_READ_ALL
    );
  },

  async getReports(): Promise<ParticipantReportItem[]> {
    return apiClient.get<ParticipantReportItem[]>(ENDPOINTS.PARTICIPANT.REPORTS);
  },

  async submitReport(payload: {
    category: ParticipantReportItem['category'];
    targetChallenge: string;
    details: string;
    attachmentName?: string;
  }): Promise<ParticipantReportItem> {
    return apiClient.post<ParticipantReportItem>(
      ENDPOINTS.PARTICIPANT.REPORTS,
      payload
    );
  },
};
