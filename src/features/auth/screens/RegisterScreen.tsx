import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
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
import { registerSchema } from '@/utils/validation';
import { useAppSelector } from '@/store/hooks';
import { useRegisterMutation } from '@/hooks/queries/useAuthQueries';
import { ApiError } from '@/services/api/client';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const registerMutation = useRegisterMutation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const totalDots = selectedRole === 'provider' ? 6 : 7;

  const handleRegister = () => {
    setServerError(null);
    const result = registerSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const key = String(err.path[0]);
        if (!fieldErrors[key]) {
          fieldErrors[key] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    registerMutation.mutate(
      { fullName, email, password, role: selectedRole },
      {
        onSuccess: () => {
          navigation.navigate('SignupEmailVerify', { email });
        },
        onError: (err) => {
          const msg =
            err instanceof ApiError
              ? err.message
              : 'Registration failed. Please try again.';
          setServerError(msg);
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 16, paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="w-[220px] h-[220px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/register-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-1">
            Create Your Account
          </Text>
          <Text className="text-[16px] font-medium text-[#6B7280] text-center mb-5 px-2">
            Join our community and start exploring new opportunities.
          </Text>

          <View className="w-full gap-[24px]">
            <View className="w-full gap-[14px]">
              <TextField
                placeholder="Full Name"
                value={fullName}
                onChangeText={(text) => {
                  setFullName(text);
                  if (serverError) setServerError(null);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                error={errors.fullName}
                rightIcon={<FigmaIcon name="profile" />}
              />

              <TextField
                placeholder="Email Address"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (serverError) setServerError(null);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
                rightIcon={<FigmaIcon name="message" />}
              />

              <TextField
                placeholder="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (serverError) setServerError(null);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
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

            <View className="items-center gap-[10px]">
              <View className="flex-row items-center justify-center gap-[20px]">
                <Button
                  title="return"
                  onPress={() => navigation.goBack()}
                  variant="outline"
                  style={{ width: 126 }}
                />
                <Button
                  title="next"
                  onPress={handleRegister}
                  variant="primary"
                  loading={registerMutation.isPending}
                  style={{ width: 116 }}
                />
              </View>

              <View className="flex-row items-center justify-center gap-[4px]">
                <Text className="text-[14px] text-[#9CA3AF]">
                  Already have an account?
                </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text className="text-[14px] text-[#7E5DF6]">
                    Log In
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="mt-5">
            <PaginationDots total={totalDots} activeIndex={0} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
