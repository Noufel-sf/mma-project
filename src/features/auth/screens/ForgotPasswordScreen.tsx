import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { FigmaIcon } from '@/components/ui/FigmaIcon';
import { forgotPasswordSchema } from '@/utils/validation';
import { useForgotPasswordMutation } from '@/hooks/queries/useAuthQueries';
import { ApiError } from '@/services/api/client';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const forgotMutation = useForgotPasswordMutation();

  const handleVerifyEmail = () => {
    const result = forgotPasswordSchema.safeParse({ email });
    if (!result.success) {
      setError(result.error.issues[0]?.message);
      return;
    }

    setError(undefined);
    forgotMutation.mutate(
      { email },
      {
        onSuccess: () => {
          navigation.navigate('OtpVerification', { email });
        },
        onError: (err) => {
          Alert.alert(
            'Request Failed',
            err instanceof ApiError ? err.message : 'Unable to send reset code.'
          );
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 20, paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="w-[260px] h-[260px] items-center justify-center mb-3">
            <Image
              source={require('@/assets/images/forgot-pwd-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-2">
            Forgot Password
          </Text>
          <Text className="text-[16px] font-medium text-[#6B7280] text-center mb-6 px-2">
            Enter your email to reset your password.
          </Text>

          <View className="w-full gap-[30px]">
            <TextField
              placeholder="Email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (error) setError(undefined);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              error={error}
              rightIcon={<FigmaIcon name="message" />}
            />

            <View className="flex-row items-center justify-center gap-[20px]">
              <Button
                title="return"
                onPress={() => navigation.goBack()}
                variant="outline"
                style={{ width: 126 }}
              />
              <Button
                title="Verify Email"
                onPress={handleVerifyEmail}
                variant="primary"
                loading={forgotMutation.isPending}
                style={{ width: 178 }}
              />
            </View>
          </View>

          <View className="mt-6">
            <PaginationDots total={2} activeIndex={1} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
