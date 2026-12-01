import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { FigmaIcon } from '@/components/ui/FigmaIcon';
import { resetPasswordSchema } from '@/utils/validation';
import { useResetPasswordMutation } from '@/hooks/queries/useAuthQueries';
import { ApiError } from '@/services/api/client';

type Props = NativeStackScreenProps<RootStackParamList, 'ResetPassword'>;

export const ResetPasswordScreen: React.FC<Props> = ({ route, navigation }) => {
  const email = route?.params?.email || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const resetMutation = useResetPasswordMutation();

  const handleResetPassword = () => {
    setServerError(null);
    const result = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!result.success) {
      const fieldErrors: { password?: string; confirmPassword?: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path[0] === 'password') fieldErrors.password = err.message;
        if (err.path[0] === 'confirmPassword') fieldErrors.confirmPassword = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    resetMutation.mutate(
      { email, password },
      {
        onSuccess: () => {
          navigation.replace('Login');
        },
        onError: (err) => {
          setServerError(
            err instanceof ApiError ? err.message : 'Unable to reset password.'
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
              source={require('@/assets/images/reset-pwd-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-2">
            Reset Password
          </Text>
          <Text className="text-[16px] font-medium text-[#6B7280] text-center mb-6">
            Create a new password.
          </Text>

          <View className="w-full gap-[26px]">
            <View className="w-full gap-[16px]">
              <TextField
                placeholder="New Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (serverError) setServerError(null);
                  if (errors.password)
                    setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                secureTextEntry
                error={errors.password}
                rightIcon={<FigmaIcon name="lock" />}
              />

              <TextField
                placeholder="Confirm Password"
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (serverError) setServerError(null);
                  if (errors.confirmPassword)
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }}
                secureTextEntry
                error={errors.confirmPassword}
                rightIcon={<FigmaIcon name="lock" />}
              />

              {serverError ? (
                <View className="w-full rounded-[12px] bg-[#FEE2E2] border border-[#FCA5A5] px-3.5 py-2.5">
                  <Text className="text-[13px] font-medium text-[#DC2626]">
                    {serverError}
                  </Text>
                </View>
              ) : null}
            </View>

            <Button
              title="Create a new password."
              onPress={handleResetPassword}
              variant="primary"
              loading={resetMutation.isPending}
              fullWidth
              size="lg"
            />
          </View>

          <View className="mt-6">
            <PaginationDots total={2} activeIndex={1} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
