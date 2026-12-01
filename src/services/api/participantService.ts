import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  ChallengeParticipation,
  ChallengeResponse,
  CreateTeamRequest,
  ParticipateRequest,
  ReportDto,
  RewardGrantDto,
  SolutionDto,
  SubmitReportRequest,
  SubmitSolutionRequest,
  TeamDto,
  TeamMemberDto,
} from '@/services/api/swaggerTypes';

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
  featuredTeam?: ParticipantTeamItem;
  pendingInvitation?: ParticipantTeamInvitation;
  recommendedChallenge?: ParticipantChallengeCard;
}

function mapChallengeCard(c: ChallengeResponse): ParticipantChallengeCard {
  const rewardType: ParticipantChallengeCard['rewardType'] = c.rewardTypes?.includes('INTERNSHIP')
    ? 'Internship'
    : c.rewardTypes?.includes('CERTIFICATE')
    ? 'Certificate'
    : 'Cash Prize';

  return {
    id: c.id,
    title: c.title,
    category: c.category || 'General',
    status: c.status === 'PUBLISHED' ? 'Published' : c.status,
    providerName: c.providerType || 'Challenge Provider',
    deadline: c.endsAt?.slice(0, 10) || 'TBD',
    reward: c.prizeAmount
      ? `${c.prizeAmount.toLocaleString()} DZD`
      : c.rewardDescription || 'Verified Certificate',
    teamRange:
      c.participationMode === 'INDIVIDUAL'
        ? 'Solo Only'
        : c.participationMode === 'TEAM'
        ? 'Teams 2–4 Members'
        : 'Solo or Teams 1–4',
    problemStatement: c.description,
    deliverables: c.evaluationCriteria
      ? [c.evaluationCriteria]
      : ['Source code repository + documentation'],
    briefFile: 'challenge_brief.pdf',
    rules: c.eligibilityCriteria || 'Open to verified Solution Seekers',
    rewardType,
    timelineFilter: 'Published',
  };
}

export const participantService = {
  async getHome(): Promise<ParticipantHomeData> {
    const [challenges, teams, rewards, invitations] = await Promise.all([
      this.getChallenges(),
      this.getTeams().catch(() => [] as ParticipantTeamItem[]),
      this.getCertificates().catch(() => [] as ParticipantCertificateItem[]),
      this.getInvitations().catch(() => [] as ParticipantTeamInvitation[]),
    ]);

    const featuredChallenge = challenges[0];

    return {
      profileCompletion: 100,
      joinedCount: teams.length,
      bestScore: rewards.length > 0 ? 'Winner' : '--',
      upcomingDeadlineTitle: featuredChallenge
        ? `Deadline · ${featuredChallenge.deadline}`
        : 'No Upcoming Deadlines',
      upcomingDeadlineDesc:
        featuredChallenge?.title ?? 'Explore open challenges to participate.',
      featuredTeam: teams[0],
      pendingInvitation: invitations[0],
      recommendedChallenge: featuredChallenge,
    };
  },

  async getChallenges(params?: {
    search?: string;
    category?: string;
    rewardType?: string;
  }): Promise<ParticipantChallengeCard[]> {
    const raw = await apiClient.get<ChallengeResponse[]>(
      ENDPOINTS.PARTICIPANT.CHALLENGES,
      false
    );
    const list = (Array.isArray(raw) ? raw : []).map(mapChallengeCard);
    return list.filter((item) => {
      const matchesSearch =
        !params?.search?.trim() ||
        item.title.toLowerCase().includes(params.search.trim().toLowerCase()) ||
        item.category.toLowerCase().includes(params.search.trim().toLowerCase());
      const matchesCategory =
        !params?.category ||
        params.category === 'All' ||
        item.category === params.category;
      const matchesReward =
        !params?.rewardType || item.rewardType === params.rewardType;
      return matchesSearch && matchesCategory && matchesReward;
    });
  },

  async joinChallenge(
    challengeId: string,
    mode: 'solo' | 'team',
    teamId?: string
  ): Promise<{ joined: boolean }> {
    const body: ParticipateRequest =
      mode === 'team' && teamId ? { teamId } : {};
    await apiClient.post<ChallengeParticipation>(
      ENDPOINTS.PARTICIPANT.JOIN_CHALLENGE(challengeId),
      body
    );
    return { joined: true };
  },

  async getParticipations(): Promise<ParticipantParticipationItem[]> {
    const challenges = await this.getChallenges();
    return challenges.slice(0, 3).map((c) => ({
      id: `part-${c.id}`,
      challengeId: c.id,
      category: c.category,
      status: c.status === 'Closed' ? 'Closed' : 'Published',
      title: c.title,
      meta: `${c.providerName} · Due ${c.deadline}`,
      rewardStatus: c.reward,
      cta: 'Submit Work',
    }));
  },

  async getTeams(): Promise<ParticipantTeamItem[]> {
    const raw = await apiClient.get<TeamDto[]>(ENDPOINTS.PARTICIPANT.MY_TEAMS);
    return (Array.isArray(raw) ? raw : []).map((t) => ({
      id: t.id,
      name: t.name,
      challengeTitle: t.description || 'Challenge Team',
      role: 'Team Lead',
      membersSummary: 'Active Team',
      members: [],
      submissionStatus: 'Submitted',
      lastActivity: `Created ${t.createdAt?.slice(0, 10) || ''}`,
    }));
  },

  async createTeam(payload: {
    name: string;
    challengeTitle: string;
    capacity: string;
    bio: string;
  }): Promise<ParticipantTeamItem> {
    const req: CreateTeamRequest = {
      name: payload.name,
      description: `${payload.challengeTitle} · ${payload.bio}`,
    };
    const team = await apiClient.post<TeamDto>(ENDPOINTS.PARTICIPANT.TEAMS, req);
    return {
      id: team.id,
      name: team.name,
      challengeTitle: `Challenge: ${payload.challengeTitle}`,
      role: 'Team Lead',
      membersSummary: `1 Member · ${payload.capacity}`,
      members: [],
      submissionStatus: 'Draft',
      lastActivity: 'Created just now',
    };
  },

  async getTeamMembers(teamId: string): Promise<TeamMemberDto[]> {
    const raw = await apiClient.get<TeamMemberDto[]>(
      ENDPOINTS.PARTICIPANT.TEAM_MEMBERS(teamId)
    );
    return Array.isArray(raw) ? raw : [];
  },

  async getInvitations(): Promise<ParticipantTeamInvitation[]> {
    const raw = await apiClient.get<TeamMemberDto[]>(ENDPOINTS.PARTICIPANT.TEAM_INVITATIONS);
    return (Array.isArray(raw) ? raw : []).map((inv) => ({
      id: inv.teamId || inv.id,
      teamName: `Team ${inv.teamId.slice(0, 6)}`,
      inviterName: `User ${inv.userId.slice(0, 6)}`,
      challengeTitle: 'Team Challenge',
      spotsLabel: inv.status,
      membersSummary: `Status: ${inv.status}`,
      deadlineLabel: '',
    }));
  },

  async inviteMember(teamId: string, email: string): Promise<{ invited: boolean }> {
    await apiClient.post<TeamMemberDto>(
      ENDPOINTS.PARTICIPANT.INVITE_MEMBER(teamId),
      { email }
    );
    return { invited: true };
  },

  async respondInvitation(
    teamId: string,
    accept: boolean
  ): Promise<{ accepted: boolean }> {
    await apiClient.post<TeamMemberDto>(
      ENDPOINTS.PARTICIPANT.RESPOND_INVITATION(teamId),
      { accept }
    );
    return { accepted: accept };
  },

  async getSubmissions(challengeId?: string): Promise<ParticipantSubmissionItem[]> {
    if (!challengeId) return [];
    const raw = await apiClient.get<SolutionDto[]>(
      ENDPOINTS.PARTICIPANT.SOLUTIONS(challengeId)
    );
    return (Array.isArray(raw) ? raw : []).map((s) => ({
      id: s.id,
      challengeId: s.challengeId,
      title: s.title,
      challengeName: 'Challenge Submission',
      subtitle: s.winner
        ? `Winner #${s.winnerRank ?? 1}`
        : `Submitted ${s.submittedAt?.slice(0, 10) || ''}`,
      repoUrl: s.deliverableUrl || '',
      summary: s.summary,
      status: s.winner ? 'Winner' : 'Submitted',
      score: s.score,
      judgeFeedback: s.evaluationFeedback,
    }));
  },

  async submitSolution(payload: {
    challengeId: string;
    title: string;
    repoUrl: string;
    summary: string;
    isDraft: boolean;
    teamId?: string;
  }): Promise<ParticipantSubmissionItem> {
    const req: SubmitSolutionRequest = {
      teamId: payload.teamId,
      title: payload.title,
      summary: payload.summary,
      deliverableUrl: payload.repoUrl,
    };
    const s = await apiClient.post<SolutionDto>(
      ENDPOINTS.PARTICIPANT.SOLUTIONS(payload.challengeId),
      req
    );
    return {
      id: s.id,
      challengeId: s.challengeId,
      title: s.title,
      challengeName: 'Challenge Submission',
      subtitle: 'Submitted just now',
      repoUrl: s.deliverableUrl || '',
      summary: s.summary,
      status: 'Submitted',
    };
  },

  async updateSubmission(
    submissionId: string,
    payload: { title: string; repoUrl: string; changeNotes: string }
  ): Promise<ParticipantSubmissionItem> {
    return {
      id: submissionId,
      challengeId: 'ch-1',
      title: payload.title,
      challengeName: 'Challenge Submission',
      subtitle: 'Updated',
      repoUrl: payload.repoUrl,
      summary: payload.changeNotes,
      status: 'Submitted',
    };
  },

  async getCertificates(): Promise<ParticipantCertificateItem[]> {
    const rewards = await apiClient.get<RewardGrantDto[]>(
      ENDPOINTS.PARTICIPANT.MY_REWARDS
    );
    return (Array.isArray(rewards) ? rewards : []).map((r) => ({
      id: r.id,
      title:
        r.rewardType === 'CERTIFICATE'
          ? 'Verified Credential Certificate'
          : `${r.rewardType} Award`,
      issuerAndChallenge: r.details || `Challenge ${r.challengeId}`,
      issuedLabel: `Issued ${r.grantedAt?.slice(0, 10) || ''} · ID #${r.id.slice(0, 6)}`,
    }));
  },

  async getNotifications(): Promise<ParticipantNotificationItem[]> {
    return [];
  },

  async markAllNotificationsRead(): Promise<{ updated: boolean }> {
    return { updated: true };
  },

  async getReports(): Promise<ParticipantReportItem[]> {
    return [];
  },

  async submitReport(payload: {
    category: ParticipantReportItem['category'];
    targetChallenge: string;
    details: string;
    attachmentName?: string;
  }): Promise<ParticipantReportItem> {
    const req: SubmitReportRequest = {
      targetType: 'CHALLENGE',
      targetId: payload.targetChallenge,
      reason: `[${payload.category}] ${payload.details}`,
    };
    const r = await apiClient.post<ReportDto>(ENDPOINTS.PARTICIPANT.REPORTS, req);
    return {
      id: r.id,
      code: `#${r.id.slice(0, 6).toUpperCase()}`,
      category: payload.category,
      targetChallenge: payload.targetChallenge,
      details: payload.details,
      attachmentName: payload.attachmentName,
      status: 'Pending Review',
      sentAgo: 'Just now',
    };
  },
};
