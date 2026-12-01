// Exact OpenAPI 3.0 DTO definitions from https://point-43.onrender.com/v3/api-docs

export type BackendRole = 'CHALLENGE_PROVIDER' | 'PARTICIPANT' | 'ADMIN';

export type ProviderType =
  | 'COMPANY'
  | 'STARTUP'
  | 'DOCTOR'
  | 'RESEARCHER'
  | 'EDUCATIONAL_INSTITUTION'
  | 'INDIVIDUAL';

export type ParticipationMode = 'INDIVIDUAL' | 'TEAM' | 'BOTH';

export type ChallengeStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED'
  | 'CLOSED'
  | 'COMPLETED';

export type RewardType = 'MONETARY' | 'CERTIFICATE' | 'INTERNSHIP';

export type ReportTargetType = 'CHALLENGE' | 'SOLUTION' | 'USER';
export type ReportStatus = 'OPEN' | 'RESOLVED' | 'DISMISSED';

export interface UserSummaryResponse {
  id: string;
  email: string;
  fullName: string;
  roles: BackendRole[];
  active: boolean;
}

export interface SwaggerAuthResponse {
  expiresInSeconds: number;
  user: UserSummaryResponse;
}

export interface SwaggerLoginRequest {
  email: string;
  password: string;
}

export interface SwaggerRegisterRequest {
  email: string;
  password: string;
  fullName: string;
  roles?: BackendRole[];
}

export interface EnableRoleRequest {
  role: BackendRole;
}

export interface RoleWorkspaceResponse {
  userId: string;
  roles: BackendRole[];
  email: string;
  message: string;
}

export interface PublicationFeeSetting {
  amount: number;
  currency: string;
}

export interface UpdatePublicationFeeRequest {
  amount: number;
  currency: string;
}

export interface CreateChallengeRequest {
  providerType?: ProviderType;
  title: string;
  description: string;
  category?: string;
  eligibilityCriteria?: string;
  evaluationCriteria?: string;
  startsAt: string;
  endsAt: string;
  participationMode: ParticipationMode;
  rewardTypes: RewardType[];
  prizeAmount?: number;
  rewardDescription?: string;
}

export interface ChallengeResponse {
  id: string;
  providerId: string;
  providerType?: ProviderType;
  title: string;
  description: string;
  category?: string;
  eligibilityCriteria?: string;
  evaluationCriteria?: string;
  startsAt: string;
  endsAt: string;
  participationMode: ParticipationMode;
  rewardTypes: RewardType[];
  prizeAmount?: number;
  rewardDescription?: string;
  status: ChallengeStatus;
  adminReviewNote?: string;
  createdAt: string;
}

export interface PayPublicationFeeRequest {
  paymentReference: string;
}

export interface ChallengePayment {
  id: string;
  challengeId: string;
  providerId: string;
  amount: number;
  currency: string;
  paymentReference: string;
  paidAt: string;
}

export interface ParticipateRequest {
  teamId?: string;
}

export interface ChallengeParticipation {
  id: string;
  challengeId: string;
  participantUserId: string;
  teamId?: string;
  joinedAt: string;
  teamParticipation: boolean;
}

export interface CreateTeamRequest {
  name: string;
  description?: string;
}

export interface TeamDto {
  id: string;
  name: string;
  description?: string;
  leaderId: string;
  createdAt: string;
}

export interface InviteTeamMemberRequest {
  email: string;
}

export interface RespondInvitationRequest {
  accept: boolean;
}

export interface TeamMemberDto {
  id: string;
  teamId: string;
  userId: string;
  fullName?: string;
  userFullName?: string;
  name?: string;
  email?: string;
  userEmail?: string;
  role: 'LEADER' | 'MEMBER';
  status: 'INVITED' | 'ACCEPTED' | 'DECLINED';
  invitedAt: string;
  respondedAt?: string;
}

export interface SubmitSolutionRequest {
  teamId?: string;
  title: string;
  summary: string;
  deliverableUrl?: string;
}

export interface SolutionDto {
  id: string;
  challengeId: string;
  participationId: string;
  submittedByUserId: string;
  teamId?: string;
  title: string;
  summary: string;
  deliverableUrl?: string;
  score?: number;
  evaluationFeedback?: string;
  evaluatedAt?: string;
  winner: boolean;
  winnerRank?: number;
  submittedAt: string;
}

export interface EvaluateSolutionRequest {
  score: number;
  feedback?: string;
}

export interface GrantRewardRequest {
  winnerRank?: number;
  rewardType: RewardType;
  amount?: number;
  details?: string;
}

export interface RewardGrantDto {
  id: string;
  challengeId: string;
  solutionId: string;
  recipientUserId: string;
  teamId?: string;
  rewardType: RewardType;
  amount?: number;
  details?: string;
  grantedAt: string;
}

export interface SubmitReportRequest {
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
}

export interface ReportDto {
  id: string;
  reporterId: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
  status: ReportStatus;
  adminNotes?: string;
  resolvedByAdminId?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface CreateUserRequest {
  email: string;
  password: string;
  fullName: string;
  roles: BackendRole[];
}

export interface UpdateUserStatusRequest {
  active: boolean;
}

export interface ReviewChallengeRequest {
  approved: boolean;
  note?: string;
}

export interface ResolveReportRequest {
  status: ReportStatus;
  adminNotes?: string;
}

export interface ActivitySummary {
  totalUsers: number;
  totalChallenges: number;
  pendingReviewChallenges: number;
  publishedChallenges: number;
  totalPayments: number;
  openReports: number;
}
