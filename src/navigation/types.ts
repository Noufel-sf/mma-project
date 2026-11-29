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
};
