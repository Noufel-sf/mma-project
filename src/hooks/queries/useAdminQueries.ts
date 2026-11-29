import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AdminActivityLogItem,
  AdminDashboardData,
  AdminModerationChallenge,
  AdminNotificationItem,
  AdminPaymentItem,
  AdminProviderItem,
  AdminReportItem,
  AdminUserItem,
  adminService,
} from '@/services/api/adminService';

export const ADMIN_QUERY_KEYS = {
  dashboard: ['admin', 'dashboard'] as const,
  providers: ['admin', 'providers'] as const,
  reports: ['admin', 'reports'] as const,
  payments: ['admin', 'payments'] as const,
  users: ['admin', 'users'] as const,
  moderation: ['admin', 'moderation'] as const,
  activityLog: ['admin', 'activityLog'] as const,
  notifications: ['admin', 'notifications'] as const,
};

export const FALLBACK_ADMIN_DASHBOARD: AdminDashboardData = {
  totalRevenues: '1.84M DZD',
  netProfits: '412.5K DZD',
  totalOrders: '1,248',
  paymentSuccess: '99.1%',
  totalUsers: '4,892',
  openReports: '6 Open',
  momGrowth: '+18.4% MoM',
  pendingProvidersCount: 4,
  openReportsCount: 6,
  chartBars: [
    { month: 'Jun', growthHeight: 42, orderHeight: 28 },
    { month: 'Jul', growthHeight: 54, orderHeight: 38 },
    { month: 'Aug', growthHeight: 48, orderHeight: 35 },
    { month: 'Sep', growthHeight: 68, orderHeight: 50 },
    { month: 'Oct', growthHeight: 80, orderHeight: 62 },
    { month: 'Nov', growthHeight: 94, orderHeight: 74 },
  ],
};

export const FALLBACK_ADMIN_PROVIDERS: AdminProviderItem[] = [
  {
    id: 'prov-1',
    name: 'GreenSahara Labs',
    subtitle: 'Research Institution · Oran · Reg #DZ-9401',
    metaLine: 'Submitted 2h ago · Docs verified',
    tab: 'Pending',
    badgeLabel: 'Pending',
    badgeTone: 'warning',
  },
  {
    id: 'prov-2',
    name: 'MedTech Algiers',
    subtitle: 'Healthcare Organization · Algiers · Reg #DZ-9388',
    metaLine: 'Submitted Yesterday · Docs verified',
    tab: 'Pending',
    badgeLabel: 'Pending',
    badgeTone: 'warning',
  },
  {
    id: 'prov-3',
    name: 'TechVision Solutions',
    subtitle: 'Technology Company · 5 Published Challenges · Paid',
    metaLine: 'Verified Partner',
    tab: 'Active',
    badgeLabel: 'Active',
    badgeTone: 'success',
  },
  {
    id: 'prov-4',
    name: 'FinOps DZ',
    subtitle: 'FinTech Startup · 3 Published Challenges · Paid',
    metaLine: 'Verified Partner',
    tab: 'Active',
    badgeLabel: 'Active',
    badgeTone: 'success',
  },
  {
    id: 'prov-5',
    name: 'NovaHealth AI',
    subtitle: 'Challenge Fee: 15,000 DZD · 3DS Failed',
    metaLine: 'Overdue by 5 days · Publishing paused',
    tab: 'Unpaid',
    badgeLabel: 'Not Paid',
    badgeTone: 'danger',
  },
  {
    id: 'prov-6',
    name: 'AgroVision DZ',
    subtitle: 'Challenge Fee: 15,000 DZD · Invoice Pending',
    metaLine: 'Overdue by 2 days · Reminder sent',
    tab: 'Unpaid',
    badgeLabel: 'Not Paid',
    badgeTone: 'danger',
  },
  {
    id: 'prov-7',
    name: 'TechVision Solutions',
    subtitle: 'Requested change: Business Email',
    metaLine: 'contact@techvision.dz → ops@techvision.dz',
    tab: 'Updates',
    badgeLabel: 'Update Req',
    badgeTone: 'purple',
  },
  {
    id: 'prov-8',
    name: 'FinOps DZ',
    subtitle: 'Requested change: Organization Legal Name',
    metaLine: 'FinOps Startup → FinOps DZ SPA',
    tab: 'Updates',
    badgeLabel: 'Update Req',
    badgeTone: 'purple',
  },
];

export const FALLBACK_ADMIN_REPORTS: AdminReportItem[] = [
  {
    id: 'rep-110',
    codeTitle: '#REP-110 · Scoring Dispute',
    sourceLine: 'From Participant: Amina Benali · CH-184',
    detailLine: 'Evaluation omitted benchmark Section 3.',
    status: 'New',
  },
  {
    id: 'rep-109',
    codeTitle: '#REP-109 · Plagiarism Flag',
    sourceLine: 'From Provider: TechVision Solutions · #SUB-442',
    detailLine: 'Repository matches public template without credit.',
    status: 'Open',
  },
  {
    id: 'rep-108',
    codeTitle: '#REP-108 · Spam Invites',
    sourceLine: 'From Team NightOwls · Unsolicited Invites',
    detailLine: '3 users flagged automated team invite messages.',
    status: 'Open',
  },
  {
    id: 'rep-106',
    codeTitle: '#REP-106 · Duplicate Team Entry',
    sourceLine: 'Merged duplicate submission and notified Team Atlas.',
    detailLine: 'Resolved by Admin Karim A. · Nov 24',
    status: 'Resolved',
  },
  {
    id: 'rep-105',
    codeTitle: '#REP-105 · Payment Timeout Dispute',
    sourceLine: 'Verified gateway reversal for FinOps DZ invoice.',
    detailLine: 'Closed by Admin Karim A. · Nov 21',
    status: 'Closed',
  },
  {
    id: 'rep-102',
    codeTitle: '#REP-102 · Improper Language Flag',
    sourceLine: 'Issued formal warning and removed flagged comment.',
    detailLine: 'Resolved by Admin Karim A. · Nov 18',
    status: 'Resolved',
  },
];

export const FALLBACK_ADMIN_PAYMENTS: AdminPaymentItem[] = [
  {
    id: 'tx-98412',
    title: 'TX-98412 · TechVision Solutions',
    meta: '15,000 DZD · Challenge Pub · CIB Gateway · Today',
    status: 'Paid',
  },
  {
    id: 'tx-98411',
    title: 'TX-98411 · FinOps DZ',
    meta: '15,000 DZD · Challenge Pub · Pending Bank Auth',
    status: 'Pending',
  },
  {
    id: 'tx-98407',
    title: 'TX-98407 · NovaHealth AI',
    meta: '15,000 DZD · Challenge Pub · 3DS Failed · Overdue 5d',
    status: 'Unpaid / Overdue',
  },
];

export const FALLBACK_ADMIN_USERS: AdminUserItem[] = [
  {
    id: 'u-1',
    name: 'Amina Benali',
    role: 'Participant',
    meta: 'amina.benali@point43.dz · Account Status: Active',
    restricted: false,
  },
  {
    id: 'u-2',
    name: 'TechVision Solutions',
    role: 'Provider',
    meta: 'ops@techvision.dz · Verified Org · 5 Challenges',
    restricted: false,
  },
  {
    id: 'u-3',
    name: 'Sofiane Khelifi',
    role: 'Participant',
    meta: 'sofiane.k@mail.dz · Account Status: Restricted',
    restricted: true,
  },
];

export const FALLBACK_ADMIN_MODERATION: AdminModerationChallenge[] = [
  {
    id: 'mod-1',
    title: 'Water Leak Telemetry Sensor',
    providerAndFee: 'TechVision Solutions · Paid 15,000 DZD',
    submittedAgo: 'Submitted 2h ago',
    complianceNote:
      'Compliance Check: Clear problem statement, valid rubric, non-discriminatory terms.',
    rewardAmount: '150,000 DZD',
    status: 'Pending Review',
  },
  {
    id: 'mod-2',
    title: 'AgriTech Soil Moisture Prediction',
    providerAndFee: 'GreenSahara Labs · Paid 15,000 DZD',
    submittedAgo: 'Submitted 5h ago',
    complianceNote:
      'Compliance Check: Verified dataset license & open submission rules.',
    rewardAmount: '200,000 DZD',
    status: 'Pending Review',
  },
  {
    id: 'mod-3',
    title: 'Bilingual OCR Receipt Parser',
    providerAndFee: 'FinOps DZ · Payment Pending',
    submittedAgo: 'Submitted Yesterday',
    complianceNote:
      'Compliance Check: Awaiting payment confirmation before publishing.',
    rewardAmount: '180,000 DZD',
    status: 'Pending Review',
  },
];

export const FALLBACK_ADMIN_ACTIVITY_LOG: AdminActivityLogItem[] = [
  {
    id: 'act-1',
    title: 'Challenge Published · Smart Urban Mobility',
    meta: 'Admin Karim A. approved CH-198 · 10:42 AM',
  },
  {
    id: 'act-2',
    title: 'User Restricted · sofiane.k@mail.dz',
    meta: 'Moderation #REP-104 policy violation · 09:15 AM',
  },
  {
    id: 'act-3',
    title: 'Payment Settled · TX-98412 (15,000 DZD)',
    meta: 'CIB Gateway confirmed · Yesterday',
  },
  {
    id: 'act-4',
    title: 'Account Registered · Challenge Provider',
    meta: 'Account #USR-2201 verified org · Yesterday',
  },
];

export const FALLBACK_ADMIN_NOTIFICATIONS: AdminNotificationItem[] = [
  {
    id: 'an-1',
    title: 'New Participant Report · #REP-110',
    body: 'Amina Benali submitted Scoring Dispute from Participant Profile → View Report.',
    timeAgo: '4m ago',
    category: 'Reports',
    unread: true,
  },
  {
    id: 'an-2',
    title: 'New Provider Report · #REP-109',
    body: 'TechVision Solutions flagged Submission #442 from Provider Profile → View Report.',
    timeAgo: '18m ago',
    category: 'Reports',
    unread: true,
  },
  {
    id: 'an-3',
    title: 'Challenge Awaiting Approval',
    body: 'Water Leak Telemetry Sensor submitted by TechVision Solutions (15,000 DZD Paid).',
    timeAgo: '2h ago',
    category: 'Moderation',
    unread: true,
  },
  {
    id: 'an-4',
    title: 'Payment Failure Flagged · #TX-98407',
    body: 'NovaHealth AI publication fee timed out at 3DS verification.',
    timeAgo: 'Yesterday',
    category: 'Payments',
    unread: false,
  },
];

export function useAdminDashboardQuery() {
  return useQuery<AdminDashboardData>({
    queryKey: ADMIN_QUERY_KEYS.dashboard,
    queryFn: async () => {
      try {
        return await adminService.getDashboard();
      } catch {
        return FALLBACK_ADMIN_DASHBOARD;
      }
    },
  });
}

export function useAdminProvidersQuery() {
  return useQuery<AdminProviderItem[]>({
    queryKey: ADMIN_QUERY_KEYS.providers,
    queryFn: async () => {
      try {
        return await adminService.getProviders();
      } catch {
        return FALLBACK_ADMIN_PROVIDERS;
      }
    },
  });
}

export function useAdminReportsQuery() {
  return useQuery<AdminReportItem[]>({
    queryKey: ADMIN_QUERY_KEYS.reports,
    queryFn: async () => {
      try {
        return await adminService.getReports();
      } catch {
        return FALLBACK_ADMIN_REPORTS;
      }
    },
  });
}

export function useAdminPaymentsQuery() {
  return useQuery<AdminPaymentItem[]>({
    queryKey: ADMIN_QUERY_KEYS.payments,
    queryFn: async () => {
      try {
        return await adminService.getPayments();
      } catch {
        return FALLBACK_ADMIN_PAYMENTS;
      }
    },
  });
}

export function useAdminUsersQuery() {
  return useQuery<AdminUserItem[]>({
    queryKey: ADMIN_QUERY_KEYS.users,
    queryFn: async () => {
      try {
        return await adminService.getUsers();
      } catch {
        return FALLBACK_ADMIN_USERS;
      }
    },
  });
}

export function useAdminModerationQueueQuery() {
  return useQuery<AdminModerationChallenge[]>({
    queryKey: ADMIN_QUERY_KEYS.moderation,
    queryFn: async () => {
      try {
        return await adminService.getModerationQueue();
      } catch {
        return FALLBACK_ADMIN_MODERATION;
      }
    },
  });
}

export function useAdminActivityLogQuery() {
  return useQuery<AdminActivityLogItem[]>({
    queryKey: ADMIN_QUERY_KEYS.activityLog,
    queryFn: async () => {
      try {
        return await adminService.getActivityLog();
      } catch {
        return FALLBACK_ADMIN_ACTIVITY_LOG;
      }
    },
  });
}

export function useAdminNotificationsQuery() {
  return useQuery<AdminNotificationItem[]>({
    queryKey: ADMIN_QUERY_KEYS.notifications,
    queryFn: async () => {
      try {
        return await adminService.getNotifications();
      } catch {
        return FALLBACK_ADMIN_NOTIFICATIONS;
      }
    },
  });
}

export function useAdminSendNotificationMutation() {
  return useMutation({
    mutationFn: async (payload: {
      audience: string;
      recipient: string;
      title: string;
      body: string;
    }) => {
      try {
        return await adminService.sendNotification(payload);
      } catch {
        return { sent: true };
      }
    },
  });
}

export function useAdminDecideChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      decision,
      note,
    }: {
      id: string;
      decision: 'approve' | 'changes' | 'reject';
      note: string;
    }) => {
      try {
        return await adminService.decideChallenge(id, decision, note);
      } catch {
        return { decided: true };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.moderation });
    },
  });
}
