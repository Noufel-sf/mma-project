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
import {
  CreateUserRequest,
  PublicationFeeSetting,
  UpdatePublicationFeeRequest,
} from '@/services/api/swaggerTypes';

export const ADMIN_QUERY_KEYS = {
  dashboard: ['admin', 'dashboard'] as const,
  providers: ['admin', 'providers'] as const,
  reports: ['admin', 'reports'] as const,
  payments: ['admin', 'payments'] as const,
  users: ['admin', 'users'] as const,
  moderation: (status = 'ALL') => ['admin', 'moderation', status] as const,
  activityLog: ['admin', 'activityLog'] as const,
  notifications: ['admin', 'notifications'] as const,
  publicationFee: ['admin', 'publicationFee'] as const,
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

export function useAdminDecideProviderMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      action,
    }: {
      id: string;
      action: 'approve' | 'reject' | 'suspend';
    }) => adminService.decideProvider(id, action),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.providers });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.users });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
  });
}

export function useAdminReportsQuery() {
  return useQuery<AdminReportItem[]>({
    queryKey: ADMIN_QUERY_KEYS.reports,
    queryFn: () => adminService.getReports(),
  });
}

export function useAdminActionReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      action,
      adminNotes,
    }: {
      id: string;
      action: 'investigate' | 'resolve' | 'close';
      adminNotes?: string;
    }) => adminService.actionReport(id, action, adminNotes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.reports });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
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

export function useAdminRestrictUserMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, restricted }: { id: string; restricted: boolean }) =>
      adminService.restrictUser(id, restricted),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.users });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.providers });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
  });
}

export function useAdminCreateUserMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateUserRequest) => adminService.createUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.users });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.providers });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
  });
}

export function useAdminModerationQueueQuery(
  status: 'ALL' | 'PENDING_REVIEW' | 'PUBLISHED' | 'REJECTED' | 'DRAFT' | 'CLOSED' | 'COMPLETED' = 'ALL'
) {
  return useQuery<AdminModerationChallenge[]>({
    queryKey: ADMIN_QUERY_KEYS.moderation(status),
    queryFn: () => adminService.getModerationQueue(status),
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

export function useAdminPublicationFeeQuery() {
  return useQuery<PublicationFeeSetting>({
    queryKey: ADMIN_QUERY_KEYS.publicationFee,
    queryFn: () => adminService.getPublicationFee(),
  });
}

export function useAdminUpdatePublicationFeeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdatePublicationFeeRequest) =>
      adminService.updatePublicationFee(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ADMIN_QUERY_KEYS.publicationFee,
      });
    },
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
      queryClient.invalidateQueries({ queryKey: ['admin', 'moderation'] });
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.dashboard });
    },
  });
}
