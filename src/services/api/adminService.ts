import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  ActivitySummary,
  ChallengePayment,
  ChallengeResponse,
  CreateUserRequest,
  PublicationFeeSetting,
  ReportDto,
  ResolveReportRequest,
  ReviewChallengeRequest,
  UpdatePublicationFeeRequest,
  UpdateUserStatusRequest,
  UserSummaryResponse,
} from '@/services/api/swaggerTypes';

export interface AdminDashboardData {
  totalRevenues: string;
  netProfits: string;
  totalOrders: string;
  paymentSuccess: string;
  totalUsers: string;
  openReports: string;
  momGrowth: string;
  pendingProvidersCount: number;
  openReportsCount: number;
  chartBars: Array<{ month: string; growthHeight: number; orderHeight: number }>;
}

export interface AdminProviderItem {
  id: string;
  name: string;
  subtitle: string;
  metaLine: string;
  tab: 'Pending' | 'Active' | 'Unpaid' | 'Updates';
  badgeLabel: string;
  badgeTone: 'warning' | 'success' | 'danger' | 'purple';
}

export interface AdminReportItem {
  id: string;
  codeTitle: string;
  sourceLine: string;
  detailLine: string;
  status: 'New' | 'Open' | 'Resolved' | 'Closed';
}

export interface AdminPaymentItem {
  id: string;
  title: string;
  meta: string;
  status: 'Paid' | 'Pending' | 'Unpaid / Overdue';
}

export interface AdminUserItem {
  id: string;
  name: string;
  role: 'Participant' | 'Provider';
  meta: string;
  restricted: boolean;
}

export interface AdminModerationChallenge {
  id: string;
  title: string;
  providerAndFee: string;
  submittedAgo: string;
  complianceNote: string;
  rewardAmount: string;
  rawStatus: ChallengeResponse['status'];
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Draft' | 'Closed';
}

export interface AdminActivityLogItem {
  id: string;
  title: string;
  meta: string;
}

export interface AdminNotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  category: 'Reports' | 'Moderation' | 'Payments';
  unread: boolean;
}

export const adminService = {
  async getDashboard(): Promise<AdminDashboardData> {
    const [activity, payments] = await Promise.all([
      apiClient.get<ActivitySummary>(ENDPOINTS.ADMIN.ACTIVITY),
      apiClient.get<ChallengePayment[]>(ENDPOINTS.ADMIN.PAYMENTS).catch(() => [] as ChallengePayment[]),
    ]);
    const paymentList = Array.isArray(payments) ? payments : [];
    const totalAmount = paymentList.reduce((sum, p) => sum + (p.amount || 0), 0);
    const currency = paymentList[0]?.currency || 'DZD';

    const monthCounts = new Map<string, number>();
    paymentList.forEach((p) => {
      const month = p.paidAt ? p.paidAt.slice(0, 7) : 'N/A';
      monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1);
    });
    const maxCount = Math.max(1, ...Array.from(monthCounts.values()));
    const chartBars = Array.from(monthCounts.entries())
      .slice(-6)
      .map(([month, count]) => ({
        month,
        growthHeight: Math.round((count / maxCount) * 90),
        orderHeight: Math.round((count / maxCount) * 70),
      }));

    return {
      totalRevenues: `${totalAmount.toLocaleString()} ${currency}`,
      netProfits: `${totalAmount.toLocaleString()} ${currency}`,
      totalOrders: String(activity.totalPayments),
      paymentSuccess: activity.totalPayments > 0 ? '100%' : '0%',
      totalUsers: String(activity.totalUsers),
      openReports: `${activity.openReports} Open`,
      momGrowth: `${activity.publishedChallenges} Published`,
      pendingProvidersCount: activity.pendingReviewChallenges,
      openReportsCount: activity.openReports,
      chartBars,
    };
  },

  async getProviders(): Promise<AdminProviderItem[]> {
    const users = await apiClient.get<UserSummaryResponse[]>(ENDPOINTS.ADMIN.USERS);
    return (Array.isArray(users) ? users : [])
      .filter((u) => u.roles?.includes('CHALLENGE_PROVIDER'))
      .map((u) => ({
        id: u.id,
        name: u.fullName,
        subtitle: u.email,
        metaLine: u.active ? 'Verified Provider Account' : 'Pending / Restricted',
        tab: u.active ? 'Active' : 'Pending',
        badgeLabel: u.active ? 'Active' : 'Pending',
        badgeTone: u.active ? 'success' : 'warning',
      }));
  },

  async decideProvider(id: string, action: 'approve' | 'reject' | 'suspend') {
    const req: UpdateUserStatusRequest = { active: action === 'approve' };
    return apiClient.patch<UserSummaryResponse>(ENDPOINTS.ADMIN.USER_STATUS(id), req);
  },

  async decideProviderUpdate(id: string, accept: boolean) {
    return { id, accept };
  },

  async getReports(status?: 'OPEN' | 'RESOLVED' | 'DISMISSED'): Promise<AdminReportItem[]> {
    const path = status
      ? `${ENDPOINTS.ADMIN.REPORTS}?status=${status}`
      : ENDPOINTS.ADMIN.REPORTS;
    const raw = await apiClient.get<ReportDto[]>(path);
    return (Array.isArray(raw) ? raw : []).map((r) => ({
      id: r.id,
      codeTitle: `#${r.id.slice(0, 6).toUpperCase()} · ${r.targetType}`,
      sourceLine: `Target: ${r.targetId}`,
      detailLine: r.reason,
      status:
        r.status === 'RESOLVED'
          ? 'Resolved'
          : r.status === 'DISMISSED'
          ? 'Closed'
          : 'Open',
    }));
  },

  async actionReport(
    id: string,
    action: 'investigate' | 'resolve' | 'close',
    adminNotes = ''
  ) {
    const req: ResolveReportRequest = {
      status:
        action === 'resolve'
          ? 'RESOLVED'
          : action === 'close'
          ? 'DISMISSED'
          : 'OPEN',
      adminNotes,
    };
    return apiClient.patch<ReportDto>(ENDPOINTS.ADMIN.REPORT_RESOLVE(id), req);
  },

  async sendNotification(payload: {
    audience: string;
    recipient: string;
    title: string;
    body: string;
  }) {
    return { sent: true, ...payload };
  },

  async getPayments(): Promise<AdminPaymentItem[]> {
    const raw = await apiClient.get<ChallengePayment[]>(ENDPOINTS.ADMIN.PAYMENTS);
    return (Array.isArray(raw) ? raw : []).map((p) => ({
      id: p.id,
      title: `${p.paymentReference} · Challenge ${p.challengeId.slice(0, 6)}`,
      meta: `${p.amount.toLocaleString()} ${p.currency} · Paid ${p.paidAt?.slice(0, 10) || ''}`,
      status: 'Paid',
    }));
  },

  async getUsers(): Promise<AdminUserItem[]> {
    const raw = await apiClient.get<UserSummaryResponse[]>(ENDPOINTS.ADMIN.USERS);
    return (Array.isArray(raw) ? raw : []).map((u) => ({
      id: u.id,
      name: u.fullName,
      role: u.roles?.includes('CHALLENGE_PROVIDER') ? 'Provider' : 'Participant',
      meta: `${u.email} · Status: ${u.active ? 'Active' : 'Restricted'}`,
      restricted: !u.active,
    }));
  },

  async createUser(payload: CreateUserRequest): Promise<UserSummaryResponse> {
    return apiClient.post<UserSummaryResponse>(ENDPOINTS.ADMIN.USERS, payload);
  },

  async restrictUser(id: string, restricted: boolean) {
    const req: UpdateUserStatusRequest = { active: !restricted };
    return apiClient.patch<UserSummaryResponse>(
      ENDPOINTS.ADMIN.USER_STATUS(id),
      req
    );
  },

  async getModerationQueue(
    status: 'ALL' | 'PENDING_REVIEW' | 'PUBLISHED' | 'REJECTED' | 'DRAFT' | 'CLOSED' | 'COMPLETED' = 'ALL'
  ): Promise<AdminModerationChallenge[]> {
    const url =
      status === 'ALL'
        ? ENDPOINTS.ADMIN.CHALLENGES
        : `${ENDPOINTS.ADMIN.CHALLENGES}?status=${status}`;
    const raw = await apiClient.get<ChallengeResponse[]>(url);
    return (Array.isArray(raw) ? raw : []).map((c) => ({
      id: c.id,
      title: c.title,
      providerAndFee: `${c.providerType || 'Provider'} · Status: ${c.status}`,
      submittedAgo: `Created ${c.createdAt?.slice(0, 10) || ''}`,
      complianceNote: c.evaluationCriteria || c.description,
      rewardAmount: c.prizeAmount ? `${c.prizeAmount.toLocaleString()} DZD` : 'TBD',
      rawStatus: c.status,
      status:
        c.status === 'PUBLISHED' || c.status === 'COMPLETED'
          ? 'Approved'
          : c.status === 'REJECTED'
          ? 'Rejected'
          : c.status === 'DRAFT'
          ? 'Draft'
          : c.status === 'CLOSED'
          ? 'Closed'
          : 'Pending Review',
    }));
  },

  async decideChallenge(
    id: string,
    decision: 'approve' | 'changes' | 'reject',
    note: string
  ) {
    const req: ReviewChallengeRequest = {
      approved: decision === 'approve',
      note,
    };
    return apiClient.post<ChallengeResponse>(
      ENDPOINTS.ADMIN.CHALLENGE_REVIEW(id),
      req
    );
  },

  async getActivityLog(): Promise<AdminActivityLogItem[]> {
    const summary = await apiClient.get<ActivitySummary>(ENDPOINTS.ADMIN.ACTIVITY);
    return [
      {
        id: 'act-1',
        title: `Total Users: ${summary.totalUsers}`,
        meta: `Published Challenges: ${summary.publishedChallenges}`,
      },
      {
        id: 'act-2',
        title: `Pending Review Challenges: ${summary.pendingReviewChallenges}`,
        meta: `Total Challenges: ${summary.totalChallenges}`,
      },
      {
        id: 'act-3',
        title: `Total Payments: ${summary.totalPayments}`,
        meta: `Open Reports: ${summary.openReports}`,
      },
    ];
  },

  async getPublicationFee(): Promise<PublicationFeeSetting> {
    return apiClient.get<PublicationFeeSetting>(ENDPOINTS.ADMIN.PUBLICATION_FEE);
  },

  async updatePublicationFee(
    payload: UpdatePublicationFeeRequest
  ): Promise<PublicationFeeSetting> {
    return apiClient.put<PublicationFeeSetting>(
      ENDPOINTS.ADMIN.PUBLICATION_FEE,
      payload
    );
  },

  async getNotifications(): Promise<AdminNotificationItem[]> {
    return [];
  },
};
