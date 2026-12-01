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
import { loginSchema } from '@/utils/validation';
import { useLoginMutation } from '@/hooks/queries/useAuthQueries';
import { ApiError } from '@/services/api/client';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const loginMutation = useLoginMutation();

  const handleLogin = () => {
    setServerError(null);
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: { email?: string; password?: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path[0] === 'email') fieldErrors.email = err.message;
        if (err.path[0] === 'password') fieldErrors.password = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setServerError(null);
    loginMutation.mutate(
      { email, password, rememberMe },
      {
        onSuccess: () => {
          navigation.replace('Main', { screen: 'Feed' });
        },
        onError: (err) => {
          const msg =
            err instanceof ApiError
              ? err.message
              : 'Unable to sign in. Please check your credentials.';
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
          <View className="w-full mb-2" style={{ aspectRatio: 360 / 234 }}>
            <Image
              source={require('@/assets/images/login-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-4">
            Welcome Back!
          </Text>

          <View className="w-full gap-[26px]">
            <View className="w-full gap-[16px]">
              <TextField
                placeholder="Email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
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
                  if (errors.password)
                    setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                secureTextEntry
                error={errors.password}
                rightIcon={<FigmaIcon name="lock" />}
              />

              {serverError ? (
                <View className="w-full rounded-[12px] bg-[#FEE2E2] border border-[#FCA5A5] px-3.5 py-2.5">
                  <Text className="text-[13px] font-medium text-[#DC2626]">
                    {serverError}
                  </Text>
                </View>
              ) : null}

              <View className="w-full flex-row items-center justify-end gap-[4px]">
                <TouchableOpacity onPress={() => setRememberMe(!rememberMe)}>
                  <Text
                    className={`text-[14px] ${
                      rememberMe ? 'text-[#7E5DF6] font-semibold' : 'text-[#9CA3AF]'
                    }`}
                  >
                    Remember Me /
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate('ForgotPassword')}
                >
                  <Text className="text-[14px] text-[#7E5DF6]">
                    {' Forgot Password?'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="w-full items-center gap-[10px]">
              <Button
                title="Log In"
                onPress={handleLogin}
                loading={loginMutation.isPending}
                fullWidth
                size="lg"
              />

              <View className="flex-row items-center justify-center gap-[4px]">
                <Text className="text-[14px] text-[#9CA3AF]">
                  {"Don't have an account?"}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('AccountType')}
                >
                  <Text className="text-[14px] text-[#7E5DF6]">
                    Create Account
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="mt-5">
            <PaginationDots total={2} activeIndex={1} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
