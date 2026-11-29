import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Feed: undefined;
  Challenges: undefined;
  About: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  AccountType: undefined;
  Login: undefined;
  Register: undefined;
  SignupEmailVerify: { email: string };
  CompleteProfile: undefined;
  BackgroundIntro: undefined;
  StatusField: undefined;
  ProfessionalBackground: undefined;
  ProviderOrgInfo: undefined;
  ProviderOrgType: undefined;
  ProviderAdditionalInfo: undefined;
  SignupSuccess: undefined;
  ForgotPassword: undefined;
  OtpVerification: { email: string };
  ResetPassword: { email?: string };
  Main: NavigatorScreenParams<MainTabParamList>;
  HowItWorks: undefined;
  EditProfile: undefined;
  AccessDenied: undefined;
  NotFound: undefined;
  ChallengeDetail: { challengeId: string };
  ProviderChallengeDetails: { challengeId?: string } | undefined;
  ProviderCreateStep1: undefined;
  ProviderCreateStep2: undefined;
  ProviderCreateStep3: undefined;
  ProviderCreateStep4: undefined;
  ProviderEditChallenge: { challengeId?: string } | undefined;
  ProviderChallengePreview: { challengeId?: string } | undefined;
  ProviderChallengeManagement: { challengeId?: string } | undefined;
  ProviderChallengePayment: { challengeId?: string } | undefined;
  ProviderPaymentResult:
    | {
        challengeId?: string;
        receiptCode?: string;
        status?: 'success' | 'pending' | 'failed';
      }
    | undefined;
  ProviderSubmissionsList: { challengeId?: string } | undefined;
  ProviderSubmissionEvaluation: { submissionId?: string } | undefined;
  ProviderWinnerSelection: { challengeId?: string } | undefined;
  ProviderRewardsManagement: { challengeId?: string } | undefined;
  ProviderReportComplaint: undefined;
  ProviderNotifications: undefined;
};
