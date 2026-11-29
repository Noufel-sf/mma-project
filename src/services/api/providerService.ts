import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';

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

export const providerService = {
  async getDashboard(): Promise<ProviderDashboardData> {
    return apiClient.get<ProviderDashboardData>(ENDPOINTS.PROVIDER.DASHBOARD);
  },

  async getChallenges(params?: {
    search?: string;
    category?: string;
    status?: string;
  }): Promise<ProviderChallengeItem[]> {
    const query = new URLSearchParams();
    if (params?.search?.trim()) query.append('search', params.search.trim());
    if (params?.category && params.category !== 'All Types') {
      query.append('category', params.category);
    }
    if (params?.status && !params.status.startsWith('All Status')) {
      query.append('status', params.status);
    }
    const qs = query.toString();
    return apiClient.get<ProviderChallengeItem[]>(
      qs ? `${ENDPOINTS.PROVIDER.CHALLENGES}?${qs}` : ENDPOINTS.PROVIDER.CHALLENGES
    );
  },

  async getChallengeDetail(id: string): Promise<ProviderChallengeItem> {
    return apiClient.get<ProviderChallengeItem>(ENDPOINTS.PROVIDER.CHALLENGE_DETAIL(id));
  },

  async createChallenge(payload: CreateChallengePayload): Promise<ProviderChallengeItem> {
    return apiClient.post<ProviderChallengeItem>(ENDPOINTS.PROVIDER.CHALLENGES, payload);
  },

  async updateChallenge(
    id: string,
    payload: Partial<ProviderChallengeItem>
  ): Promise<ProviderChallengeItem> {
    return apiClient.patch<ProviderChallengeItem>(
      ENDPOINTS.PROVIDER.CHALLENGE_DETAIL(id),
      payload
    );
  },

  async updateChallengeSettings(
    id: string,
    settings: {
      acceptParticipants: boolean;
      allowTeamFormation: boolean;
      allowSubmissionEdits: boolean;
    }
  ): Promise<ProviderChallengeItem> {
    return apiClient.patch<ProviderChallengeItem>(
      ENDPOINTS.PROVIDER.CHALLENGE_SETTINGS(id),
      settings
    );
  },

  async closeChallenge(id: string): Promise<{ closed: boolean }> {
    return apiClient.post<{ closed: boolean }>(ENDPOINTS.PROVIDER.CHALLENGE_CLOSE(id));
  },

  async payChallengeFee(payload: PaymentPayload): Promise<PaymentResultResponse> {
    return apiClient.post<PaymentResultResponse>(
      ENDPOINTS.PROVIDER.PAY_FEE(payload.challengeId),
      payload
    );
  },

  async getSubmissions(challengeId?: string): Promise<ProviderSubmissionItem[]> {
    return apiClient.get<ProviderSubmissionItem[]>(
      ENDPOINTS.PROVIDER.SUBMISSIONS(challengeId)
    );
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
    return apiClient.post<ProviderSubmissionItem>(
      ENDPOINTS.PROVIDER.SUBMISSION_EVALUATE(submissionId),
      payload
    );
  },

  async selectWinners(
    challengeId: string,
    winnerSubmissionIds: string[]
  ): Promise<{ confirmed: boolean }> {
    return apiClient.post<{ confirmed: boolean }>(
      ENDPOINTS.PROVIDER.SELECT_WINNERS(challengeId),
      { winnerSubmissionIds }
    );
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
    return apiClient.patch<{ saved: boolean }>(
      ENDPOINTS.PROVIDER.REWARDS(challengeId),
      payload
    );
  },

  async getNotifications(): Promise<ProviderNotificationItem[]> {
    return apiClient.get<ProviderNotificationItem[]>(ENDPOINTS.PROVIDER.NOTIFICATIONS);
  },

  async markAllNotificationsRead(): Promise<{ updated: boolean }> {
    return apiClient.post<{ updated: boolean }>(
      ENDPOINTS.PROVIDER.NOTIFICATIONS_READ_ALL
    );
  },

  async getReports(): Promise<ProviderReportItem[]> {
    return apiClient.get<ProviderReportItem[]>(ENDPOINTS.PROVIDER.REPORTS);
  },

  async submitReport(payload: {
    category: ProviderReportItem['category'];
    targetReference: string;
    details: string;
    attachmentName?: string;
  }): Promise<ProviderReportItem> {
    return apiClient.post<ProviderReportItem>(ENDPOINTS.PROVIDER.REPORTS, payload);
  },
};
