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

export function useAdminDashboardQuery() {
  return useQuery<AdminDashboardData>({
    queryKey: ADMIN_QUERY_KEYS.dashboard,
    queryFn: () => adminService.getDashboard(),
  });
}

export function useAdminProvidersQuery() {
  return useQuery<AdminProviderItem[]>({
    queryKey: ADMIN_QUERY_KEYS.providers,
    queryFn: () => adminService.getProviders(),
  });
}

export function useAdminReportsQuery() {
  return useQuery<AdminReportItem[]>({
    queryKey: ADMIN_QUERY_KEYS.reports,
    queryFn: () => adminService.getReports(),
  });
}

export function useAdminPaymentsQuery() {
  return useQuery<AdminPaymentItem[]>({
    queryKey: ADMIN_QUERY_KEYS.payments,
    queryFn: () => adminService.getPayments(),
  });
}

export function useAdminUsersQuery() {
  return useQuery<AdminUserItem[]>({
    queryKey: ADMIN_QUERY_KEYS.users,
    queryFn: () => adminService.getUsers(),
  });
}

export function useAdminModerationQueueQuery() {
  return useQuery<AdminModerationChallenge[]>({
    queryKey: ADMIN_QUERY_KEYS.moderation,
    queryFn: () => adminService.getModerationQueue(),
  });
}

export function useAdminActivityLogQuery() {
  return useQuery<AdminActivityLogItem[]>({
    queryKey: ADMIN_QUERY_KEYS.activityLog,
    queryFn: () => adminService.getActivityLog(),
  });
}

export function useAdminNotificationsQuery() {
  return useQuery<AdminNotificationItem[]>({
    queryKey: ADMIN_QUERY_KEYS.notifications,
    queryFn: () => adminService.getNotifications(),
  });
}

export function useAdminSendNotificationMutation() {
  return useMutation({
    mutationFn: (payload: {
      audience: string;
      recipient: string;
      title: string;
      body: string;
    }) => adminService.sendNotification(payload),
  });
}

export function useAdminDecideChallengeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      decision,
      note,
    }: {
      id: string;
      decision: 'approve' | 'changes' | 'reject';
      note: string;
    }) => adminService.decideChallenge(id, decision, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.moderation });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
  });
}
