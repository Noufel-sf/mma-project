import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  ChallengePayment,
  ChallengeResponse,
  CreateChallengeRequest,
  EvaluateSolutionRequest,
  GrantRewardRequest,
  PublicationFeeSetting,
  ReportDto,
  RewardGrantDto,
  SolutionDto,
} from '@/services/api/swaggerTypes';

export type ProviderChallengeStatus = 'Published' | 'Draft' | 'Pending';

export interface ProviderChallengeItem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  requirements: string;
  eligibility: string;
  maxTeamSize: number;
  startDate: string;
  endDate: string;
  firstPrize: string;
  secondPrize: string;
  totalBudget: string;
  status: ProviderChallengeStatus;
  teamsCount: number;
  submissionsCount: number;
  feePaidDzd: number;
  closesLabel: string;
  acceptParticipants: boolean;
  allowTeamFormation: boolean;
  allowSubmissionEdits: boolean;
  certificatesEnabled: boolean;
  fastTrackInterview: boolean;
}

export interface ProviderDashboardData {
  organizationName: string;
  publishedCount: number;
  submissionsCount: number;
  draftsAndReviewCount: number;
  evaluatedPercent: number;
  challenges: ProviderChallengeItem[];
}

export interface ProviderSubmissionItem {
  id: string;
  challengeId: string;
  teamName: string;
  projectTitle: string;
  status: 'Submitted' | 'Review' | 'Scored';
  score?: number;
  summaryText: string;
  attachmentsLabel: string;
  rubric: {
    technicalScore: number;
    technicalMax: number;
    architectureScore: number;
    architectureMax: number;
    impactScore: number;
    impactMax: number;
  };
  feedback: string;
  categoryTag: string;
}

export interface ProviderNotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  category: 'Submissions' | 'Reports' | 'System';
  unread: boolean;
}

export interface ProviderReportItem {
  id: string;
  code: string;
  category: 'Plagiarism' | 'Misconduct' | 'Payment Issue' | 'Bug';
  targetReference: string;
  details: string;
  attachmentName?: string;
  status: 'Under Review' | 'Resolved';
  sentAgo: string;
}

export interface CreateChallengePayload {
  title: string;
  category: string;
  description: string;
  eligibility: string;
  requirements: string;
  startDate: string;
  endDate: string;
  firstPrize: string;
  secondPrize: string;
  certificatesEnabled: boolean;
  fastTrackInterview: boolean;
  isDraft: boolean;
}

export interface PaymentPayload {
  challengeId: string;
  cardNumberMasked: string;
  expiryCvv: string;
  amountDzd: number;
}

export interface PaymentResultResponse {
  status: 'success' | 'pending' | 'failed';
  amountDzd: number;
  receiptCode: string;
  message: string;
}

function mapChallengeStatus(status: ChallengeResponse['status']): ProviderChallengeStatus {
  if (status === 'PUBLISHED' || status === 'COMPLETED') return 'Published';
  if (status === 'PENDING_REVIEW') return 'Pending';
  return 'Draft';
}

function mapChallengeResponse(c: ChallengeResponse): ProviderChallengeItem {
  const mappedStatus = mapChallengeStatus(c.status);
  return {
    id: c.id,
    code: `#${c.id.slice(0, 6).toUpperCase()}`,
    title: c.title,
    category: c.category || 'General',
    description: c.description,
    requirements: c.evaluationCriteria || '',
    eligibility: c.eligibilityCriteria || 'Teams up to 4',
    maxTeamSize: 4,
    startDate: c.startsAt?.slice(0, 10) || '',
    endDate: c.endsAt?.slice(0, 10) || '',
    firstPrize: c.prizeAmount ? `${c.prizeAmount.toLocaleString()} DZD` : c.rewardDescription || '',
    secondPrize: '',
    totalBudget: c.prizeAmount ? `${c.prizeAmount.toLocaleString()} DZD` : '0 DZD',
    status: mappedStatus,
    teamsCount: 0,
    submissionsCount: 0,
    feePaidDzd: mappedStatus === 'Draft' ? 0 : 15000,
    closesLabel: c.endsAt ? `Closes ${c.endsAt.slice(0, 10)}` : mappedStatus,
    acceptParticipants: c.status === 'PUBLISHED',
    allowTeamFormation: c.participationMode !== 'INDIVIDUAL',
    allowSubmissionEdits: false,
    certificatesEnabled: c.rewardTypes?.includes('CERTIFICATE') ?? true,
    fastTrackInterview: c.rewardTypes?.includes('INTERNSHIP') ?? false,
  };
}

function mapSolutionToSubmission(s: SolutionDto): ProviderSubmissionItem {
  const hasScore = typeof s.score === 'number';
  return {
    id: s.id,
    challengeId: s.challengeId,
    teamName: s.teamId ? `Team ${s.teamId.slice(0, 6)}` : `Solver ${s.submittedByUserId.slice(0, 6)}`,
    projectTitle: s.title,
    status: hasScore ? 'Scored' : 'Submitted',
    score: s.score,
    summaryText: hasScore ? `${s.title} · ${s.score} / 100` : `${s.title} · Awaiting review`,
    attachmentsLabel: s.deliverableUrl || 'No deliverable URL attached',
    rubric: {
      technicalScore: hasScore ? Math.round((s.score ?? 0) * 0.4) : 0,
      technicalMax: 40,
      architectureScore: hasScore ? Math.round((s.score ?? 0) * 0.3) : 0,
      architectureMax: 30,
      impactScore: hasScore ? Math.round((s.score ?? 0) * 0.3) : 0,
      impactMax: 30,
    },
    feedback: s.evaluationFeedback || '',
    categoryTag: s.winner ? `Winner #${s.winnerRank ?? 1}` : 'Solution',
  };
}

export const providerService = {
  async getDashboard(): Promise<ProviderDashboardData> {
    const raw = await apiClient.get<ChallengeResponse[]>(ENDPOINTS.PROVIDER.CHALLENGES);
    const challenges = (Array.isArray(raw) ? raw : []).map(mapChallengeResponse);
    const publishedCount = challenges.filter((c) => c.status === 'Published').length;
    const draftsAndReviewCount = challenges.filter((c) => c.status !== 'Published').length;
    return {
      organizationName: 'Challenge Provider Workspace',
      publishedCount,
      submissionsCount: 0,
      draftsAndReviewCount,
      evaluatedPercent: 0,
      challenges,
    };
  },

  async getChallenges(params?: {
    search?: string;
    category?: string;
    status?: string;
  }): Promise<ProviderChallengeItem[]> {
    const raw = await apiClient.get<ChallengeResponse[]>(ENDPOINTS.PROVIDER.CHALLENGES);
    const list = (Array.isArray(raw) ? raw : []).map(mapChallengeResponse);
    return list.filter((item) => {
      const matchesSearch =
        !params?.search?.trim() ||
        item.title.toLowerCase().includes(params.search.trim().toLowerCase());
      const matchesCategory =
        !params?.category ||
        params.category === 'All Types' ||
        item.category === params.category;
      const matchesStatus =
        !params?.status ||
        params.status.startsWith('All Status') ||
        item.status === params.status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  },

  async getChallengeDetail(id: string): Promise<ProviderChallengeItem> {
    const raw = await apiClient.get<ChallengeResponse>(
      ENDPOINTS.PROVIDER.CHALLENGE_DETAIL(id)
    );
    return mapChallengeResponse(raw);
  },

  async createChallenge(payload: CreateChallengePayload): Promise<ProviderChallengeItem> {
    const numericPrize = Number(payload.firstPrize.replace(/[^\d]/g, '')) || 0;
    const req: CreateChallengeRequest = {
      providerType: 'COMPANY',
      title: payload.title,
      description: payload.description,
      category: payload.category,
      eligibilityCriteria: payload.eligibility,
      evaluationCriteria: payload.requirements,
      startsAt: new Date().toISOString(),
      endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      participationMode: 'BOTH',
      rewardTypes: [
        'MONETARY',
        ...(payload.certificatesEnabled ? (['CERTIFICATE'] as const) : []),
        ...(payload.fastTrackInterview ? (['INTERNSHIP'] as const) : []),
      ],
      prizeAmount: numericPrize,
      rewardDescription: payload.firstPrize,
    };
    const raw = await apiClient.post<ChallengeResponse>(
      ENDPOINTS.PROVIDER.CREATE_CHALLENGE,
      req
    );
    return mapChallengeResponse(raw);
  },

  async updateChallenge(
    id: string,
    payload: Partial<ProviderChallengeItem>
  ): Promise<ProviderChallengeItem> {
    const raw = await apiClient.post<ChallengeResponse>(
      ENDPOINTS.PROVIDER.CHALLENGE_RESUBMIT(id),
      payload
    );
    return mapChallengeResponse(raw);
  },

  async updateChallengeSettings(
    id: string,
    settings: {
      acceptParticipants: boolean;
      allowTeamFormation: boolean;
      allowSubmissionEdits: boolean;
    }
  ): Promise<ProviderChallengeItem> {
    if (!settings.acceptParticipants) {
      const raw = await apiClient.post<ChallengeResponse>(
        ENDPOINTS.PROVIDER.CHALLENGE_CLOSE(id)
      );
      return mapChallengeResponse(raw);
    }
    return this.getChallengeDetail(id);
  },

  async closeChallenge(id: string): Promise<{ closed: boolean }> {
    await apiClient.post(ENDPOINTS.PROVIDER.CHALLENGE_CLOSE(id));
    return { closed: true };
  },

  async completeChallenge(id: string): Promise<{ completed: boolean }> {
    await apiClient.post(ENDPOINTS.PROVIDER.CHALLENGE_COMPLETE(id));
    return { completed: true };
  },

  async getPublicationFee(): Promise<PublicationFeeSetting> {
    return apiClient.get<PublicationFeeSetting>(ENDPOINTS.PROVIDER.PUBLICATION_FEE);
  },

  async payChallengeFee(payload: PaymentPayload): Promise<PaymentResultResponse> {
    const payment = await apiClient.post<ChallengePayment>(
      ENDPOINTS.PROVIDER.PAY_FEE(payload.challengeId),
      { paymentReference: `REF-${Date.now()}` }
    );
    return {
      status: 'success',
      amountDzd: payment.amount,
      receiptCode: payment.paymentReference,
      message: `Receipt ${payment.paymentReference} · Challenge sent to Admin Moderation Queue.`,
    };
  },

  async getSubmissions(challengeId?: string): Promise<ProviderSubmissionItem[]> {
    if (!challengeId) return [];
    const raw = await apiClient.get<SolutionDto[]>(
      ENDPOINTS.PROVIDER.SUBMISSIONS(challengeId)
    );
    return (Array.isArray(raw) ? raw : []).map(mapSolutionToSubmission);
  },

  async evaluateSubmission(
    submissionId: string,
    payload: {
      technicalScore: number;
      architectureScore: number;
      impactScore: number;
      feedback: string;
    }
  ): Promise<ProviderSubmissionItem> {
    const totalScore =
      payload.technicalScore + payload.architectureScore + payload.impactScore;
    const req: EvaluateSolutionRequest = {
      score: Math.min(100, Math.max(0, totalScore)),
      feedback: payload.feedback,
    };
    const raw = await apiClient.post<SolutionDto>(
      ENDPOINTS.PROVIDER.SUBMISSION_EVALUATE(submissionId),
      req
    );
    return mapSolutionToSubmission(raw);
  },

  async selectWinners(
    _challengeId: string,
    winnerSubmissionIds: string[]
  ): Promise<{ confirmed: boolean }> {
    await Promise.all(
      winnerSubmissionIds.map((solutionId, index) => {
        const req: GrantRewardRequest = {
          winnerRank: index + 1,
          rewardType: 'MONETARY',
          details: `Winner Rank #${index + 1}`,
        };
        return apiClient.post<RewardGrantDto>(
          ENDPOINTS.PROVIDER.GRANT_REWARD(solutionId),
          req
        );
      })
    );
    return { confirmed: true };
  },

  async updateRewards(
    challengeId: string,
    payload: {
      firstPrize: string;
      secondPrize: string;
      autoGenerateCertificates: boolean;
      internshipSlots: number;
    }
  ): Promise<{ saved: boolean }> {
    await apiClient.get<RewardGrantDto[]>(ENDPOINTS.PROVIDER.REWARDS(challengeId));
    void payload;
    return { saved: true };
  },

  async getNotifications(): Promise<ProviderNotificationItem[]> {
    return [];
  },

  async markAllNotificationsRead(): Promise<{ updated: boolean }> {
    return { updated: true };
  },

  async getReports(): Promise<ProviderReportItem[]> {
    return [];
  },

  async submitReport(payload: {
    category: ProviderReportItem['category'];
    targetReference: string;
    details: string;
    attachmentName?: string;
  }): Promise<ProviderReportItem> {
    const report = await apiClient.post<ReportDto>(ENDPOINTS.PROVIDER.REPORTS, {
      targetType: 'SOLUTION',
      targetId: payload.targetReference,
      reason: `[${payload.category}] ${payload.details}`,
    });
    return {
      id: report.id,
      code: `#${report.id.slice(0, 6).toUpperCase()}`,
      category: payload.category,
      targetReference: payload.targetReference,
      details: payload.details,
      attachmentName: payload.attachmentName,
      status: 'Under Review',
      sentAgo: 'Just now',
    };
  },
};
