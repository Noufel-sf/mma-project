import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { OtpEnvelopeIllustration } from '@/components/ui/OtpEnvelopeIllustration';
import { useAppSelector } from '@/store/hooks';
import {
  useResendCodeMutation,
  useVerifyEmailMutation,
} from '@/hooks/queries/useAuthQueries';
import { ApiError } from '@/services/api/client';

type Props = NativeStackScreenProps<RootStackParamList, 'SignupEmailVerify'>;

export const SignupEmailVerifyScreen: React.FC<Props> = ({ route, navigation }) => {
  const email = route?.params?.email || '';
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  const verifyMutation = useVerifyEmailMutation();
  const resendMutation = useResendCodeMutation();
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [inlineInfo, setInlineInfo] = useState<string | null>(null);

  const totalDots = selectedRole === 'provider' ? 6 : 7;

  const handleChangeText = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text.slice(-1);
    setCode(newCode);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
      setFocusedIndex(index + 1);
    }
  };

  const handleKeyPress = (e: { nativeEvent: { key: string } }, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    }
  };

  const handleVerify = () => {
    if (verifyMutation.isPending) return;
    setInlineError(null);
    setInlineInfo(null);
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setInlineError('Please enter the full 6-digit verification code.');
      return;
    }

    verifyMutation.mutate(
      { email, code: fullCode },
      {
        onSuccess: () => {
          if (selectedRole === 'provider') {
            navigation.navigate('ProviderOrgInfo');
          } else {
            navigation.navigate('CompleteProfile');
          }
        },
        onError: (err) => {
          const msg =
            err instanceof ApiError
              ? err.message
              : 'Verification failed. Please check your code.';
          setInlineError(msg);
        },
      }
    );
  };

  const handleResend = () => {
    setInlineError(null);
    setInlineInfo(null);
    resendMutation.mutate(email, {
      onSuccess: () => {
        setInlineInfo(`A new verification code has been sent to ${email || 'your email'}.`);
      },
      onError: (err) => {
        setInlineError(err instanceof ApiError ? err.message : 'Unable to resend code.');
      },
    });
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="topLeft" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="mb-6">
            <OtpEnvelopeIllustration />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-2">
            Email Verification
          </Text>
          <Text className="text-[16px] font-medium text-[#6B7280] text-center mb-7 px-2 leading-[24px]">
            {"We've sent a verification code to your email address. Enter the code below to verify your account."}
          </Text>

          <View className="w-full gap-[26px]">
            <View className="flex-row items-center justify-center gap-[6px]">
              {code.map((digit, idx) => {
                const isFocused = focusedIndex === idx;
                return (
                  <View
                    key={idx}
                    className="flex-1 h-[48px] rounded-[16px] items-center justify-center"
                    style={{
                      backgroundColor: isFocused || digit ? '#FFFFFF' : '#F2F4F8',
                      borderColor: isFocused ? '#7E5DF6' : '#D8DCE6',
                      borderWidth: isFocused ? 2 : 1,
                    }}
                  >
                    <TextInput
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      value={digit}
                      onFocus={() => setFocusedIndex(idx)}
                      onChangeText={(text) => {
                        if (inlineError) setInlineError(null);
                        handleChangeText(text, idx);
                      }}
                      onKeyPress={(e) => handleKeyPress(e, idx)}
                      keyboardType="number-pad"
                      maxLength={1}
                      className="w-full h-full text-center text-[18px] font-semibold text-[#141518]"
                      selectTextOnFocus
                    />
                  </View>
                );
              })}
            </View>

            {inlineError ? (
              <View className="w-full rounded-[12px] bg-[#FEE2E2] border border-[#FCA5A5] px-3.5 py-2.5">
                <Text className="text-[13px] font-medium text-[#DC2626] text-center">
                  {inlineError}
                </Text>
              </View>
            ) : null}

            {inlineInfo ? (
              <View className="w-full rounded-[12px] bg-[#EEF2FF] border border-[#C7D2FE] px-3.5 py-2.5">
                <Text className="text-[13px] font-medium text-[#4F46E5] text-center">
                  {inlineInfo}
                </Text>
              </View>
            ) : null}

            <View className="items-center gap-[10px]">
              <View className="flex-row items-center justify-center gap-[20px]">
                <Button
                  title="return"
                  onPress={() => navigation.goBack()}
                  variant="outline"
                  style={{ width: 126 }}
                />
                <Button
                  title="Verify Email"
                  onPress={handleVerify}
                  variant="primary"
                  loading={verifyMutation.isPending}
                  style={{ width: 178 }}
                />
              </View>

              <View className="flex-row items-center justify-center gap-[5px] mt-1">
                <Text className="text-[14px] text-[#9CA3AF]">
                  {"Didn't receive the code"}
                </Text>
                <TouchableOpacity onPress={handleResend} disabled={resendMutation.isPending}>
                  <Text className="text-[14px] text-[#7E5DF6]">
                    Resend Code
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="mt-6">
            <PaginationDots total={totalDots} activeIndex={1} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
