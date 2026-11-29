import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { SplashScreen } from '@/features/onboarding/screens/SplashScreen';
import { WelcomeScreen } from '@/features/onboarding/screens/WelcomeScreen';
import { AccountTypeScreen } from '@/features/auth/screens/AccountTypeScreen';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { RegisterScreen } from '@/features/auth/screens/RegisterScreen';
import { SignupEmailVerifyScreen } from '@/features/auth/screens/SignupEmailVerifyScreen';
import { CompleteProfileScreen } from '@/features/auth/screens/CompleteProfileScreen';
import { BackgroundIntroScreen } from '@/features/auth/screens/BackgroundIntroScreen';
import { StatusFieldScreen } from '@/features/auth/screens/StatusFieldScreen';
import { ProfessionalBackgroundScreen } from '@/features/auth/screens/ProfessionalBackgroundScreen';
import { ProviderOrgInfoScreen } from '@/features/auth/screens/ProviderOrgInfoScreen';
import { ProviderOrgTypeScreen } from '@/features/auth/screens/ProviderOrgTypeScreen';
import { ProviderAdditionalInfoScreen } from '@/features/auth/screens/ProviderAdditionalInfoScreen';
import { SignupSuccessScreen } from '@/features/auth/screens/SignupSuccessScreen';
import { ForgotPasswordScreen } from '@/features/auth/screens/ForgotPasswordScreen';
import { OtpVerificationScreen } from '@/features/auth/screens/OtpVerificationScreen';
import { ResetPasswordScreen } from '@/features/auth/screens/ResetPasswordScreen';
import { ChallengeDetailScreen } from '@/features/challenges/screens/ChallengeDetailScreen';
import { HowItWorksScreen } from '@/features/challenges/screens/HowItWorksScreen';
import { AccessDeniedScreen } from '@/features/challenges/screens/AccessDeniedScreen';
import { NotFoundScreen } from '@/features/challenges/screens/NotFoundScreen';
import { EditProfileScreen } from '@/features/profile/screens/EditProfileScreen';
import { ProviderChallengeDetailsScreen } from '@/features/provider/screens/ProviderChallengeDetailsScreen';
import { ProviderCreateChallengeStep1Screen } from '@/features/provider/screens/ProviderCreateChallengeStep1Screen';
import { ProviderCreateChallengeStep2Screen } from '@/features/provider/screens/ProviderCreateChallengeStep2Screen';
import { ProviderCreateChallengeStep3Screen } from '@/features/provider/screens/ProviderCreateChallengeStep3Screen';
import { ProviderCreateChallengeStep4Screen } from '@/features/provider/screens/ProviderCreateChallengeStep4Screen';
import { ProviderEditChallengeScreen } from '@/features/provider/screens/ProviderEditChallengeScreen';
import { ProviderChallengePreviewScreen } from '@/features/provider/screens/ProviderChallengePreviewScreen';
import { ProviderChallengeManagementScreen } from '@/features/provider/screens/ProviderChallengeManagementScreen';
import { ProviderChallengePaymentScreen } from '@/features/provider/screens/ProviderChallengePaymentScreen';
import { ProviderPaymentResultScreen } from '@/features/provider/screens/ProviderPaymentResultScreen';
import { ProviderSubmissionsListScreen } from '@/features/provider/screens/ProviderSubmissionsListScreen';
import { ProviderSubmissionEvaluationScreen } from '@/features/provider/screens/ProviderSubmissionEvaluationScreen';
import { ProviderWinnerSelectionScreen } from '@/features/provider/screens/ProviderWinnerSelectionScreen';
import { ProviderRewardsManagementScreen } from '@/features/provider/screens/ProviderRewardsManagementScreen';
import { ProviderReportComplaintScreen } from '@/features/provider/screens/ProviderReportComplaintScreen';
import { ProviderNotificationsScreen } from '@/features/provider/screens/ProviderNotificationsScreen';
import { MainTabNavigator } from '@/navigation/MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="AccountType" component={AccountTypeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="SignupEmailVerify" component={SignupEmailVerifyScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
      <Stack.Screen name="BackgroundIntro" component={BackgroundIntroScreen} />
      <Stack.Screen name="StatusField" component={StatusFieldScreen} />
      <Stack.Screen
        name="ProfessionalBackground"
        component={ProfessionalBackgroundScreen}
      />
      <Stack.Screen name="ProviderOrgInfo" component={ProviderOrgInfoScreen} />
      <Stack.Screen name="ProviderOrgType" component={ProviderOrgTypeScreen} />
      <Stack.Screen
        name="ProviderAdditionalInfo"
        component={ProviderAdditionalInfoScreen}
      />
      <Stack.Screen name="SignupSuccess" component={SignupSuccessScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen name="HowItWorks" component={HowItWorksScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="AccessDenied" component={AccessDeniedScreen} />
      <Stack.Screen name="NotFound" component={NotFoundScreen} />
      <Stack.Screen
        name="ChallengeDetail"
        component={ChallengeDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderChallengeDetails"
        component={ProviderChallengeDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderCreateStep1"
        component={ProviderCreateChallengeStep1Screen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderCreateStep2"
        component={ProviderCreateChallengeStep2Screen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderCreateStep3"
        component={ProviderCreateChallengeStep3Screen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderCreateStep4"
        component={ProviderCreateChallengeStep4Screen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderEditChallenge"
        component={ProviderEditChallengeScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderChallengePreview"
        component={ProviderChallengePreviewScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderChallengeManagement"
        component={ProviderChallengeManagementScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderChallengePayment"
        component={ProviderChallengePaymentScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderPaymentResult"
        component={ProviderPaymentResultScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderSubmissionsList"
        component={ProviderSubmissionsListScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderSubmissionEvaluation"
        component={ProviderSubmissionEvaluationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderWinnerSelection"
        component={ProviderWinnerSelectionScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderRewardsManagement"
        component={ProviderRewardsManagementScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderReportComplaint"
        component={ProviderReportComplaintScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProviderNotifications"
        component={ProviderNotificationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
};
