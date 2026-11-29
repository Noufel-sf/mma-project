import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';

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
  status: 'Pending Review' | 'Approved' | 'Rejected';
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
    return apiClient.get<AdminDashboardData>(ENDPOINTS.ADMIN.DASHBOARD);
  },
  async getProviders(): Promise<AdminProviderItem[]> {
    return apiClient.get<AdminProviderItem[]>(ENDPOINTS.ADMIN.PROVIDERS);
  },
  async decideProvider(id: string, action: 'approve' | 'reject' | 'suspend') {
    return apiClient.post(ENDPOINTS.ADMIN.PROVIDER_DECIDE(id), { action });
  },
  async decideProviderUpdate(id: string, accept: boolean) {
    return apiClient.post(ENDPOINTS.ADMIN.PROVIDER_UPDATE_DECIDE(id), { accept });
  },
  async getReports(): Promise<AdminReportItem[]> {
    return apiClient.get<AdminReportItem[]>(ENDPOINTS.ADMIN.REPORTS);
  },
  async actionReport(id: string, action: 'investigate' | 'resolve' | 'close') {
    return apiClient.post(ENDPOINTS.ADMIN.REPORT_ACTION(id), { action });
  },
  async sendNotification(payload: {
    audience: string;
    recipient: string;
    title: string;
    body: string;
  }) {
    return apiClient.post(ENDPOINTS.ADMIN.NOTIFY_SEND, payload);
  },
  async getPayments(): Promise<AdminPaymentItem[]> {
    return apiClient.get<AdminPaymentItem[]>(ENDPOINTS.ADMIN.PAYMENTS);
  },
  async getUsers(): Promise<AdminUserItem[]> {
    return apiClient.get<AdminUserItem[]>(ENDPOINTS.ADMIN.USERS);
  },
  async restrictUser(id: string, restricted: boolean) {
    return apiClient.post(ENDPOINTS.ADMIN.USER_RESTRICT(id), { restricted });
  },
  async getModerationQueue(): Promise<AdminModerationChallenge[]> {
    return apiClient.get<AdminModerationChallenge[]>(ENDPOINTS.ADMIN.MODERATION_QUEUE);
  },
  async decideChallenge(
    id: string,
    decision: 'approve' | 'changes' | 'reject',
    note: string
  ) {
    return apiClient.post(ENDPOINTS.ADMIN.CHALLENGE_DECIDE(id), { decision, note });
  },
  async getActivityLog(): Promise<AdminActivityLogItem[]> {
    return apiClient.get<AdminActivityLogItem[]>(ENDPOINTS.ADMIN.ACTIVITY_LOG);
  },
  async getNotifications(): Promise<AdminNotificationItem[]> {
    return apiClient.get<AdminNotificationItem[]>(ENDPOINTS.ADMIN.NOTIFICATIONS);
  },
  async markAllNotificationsRead() {
    return apiClient.post(ENDPOINTS.ADMIN.NOTIFICATIONS_READ_ALL);
  },
};
