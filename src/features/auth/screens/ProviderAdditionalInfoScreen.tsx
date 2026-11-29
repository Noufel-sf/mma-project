import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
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
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateSignupDraft } from '@/store/slices/authSlice';
import { useCompleteProviderMutation } from '@/hooks/queries/useProfileQueries';
import { ApiError } from '@/services/api/client';
import { Check } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'ProviderAdditionalInfo'>;

export const ProviderAdditionalInfoScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const signupDraft = useAppSelector((state) => state.auth.signupDraft);
  const completeMutation = useCompleteProviderMutation();

  const [phone, setPhone] = useState('');
  const [logoUploaded, setLogoUploaded] = useState(false);
  const [description, setDescription] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const handleCreateAccount = () => {
    if (!agreedTerms) {
      Alert.alert('Terms & Conditions', 'Please agree to the Terms & Conditions to continue.');
      return;
    }

    dispatch(updateSignupDraft({ phone, description }));

    completeMutation.mutate(
      {
        organizationName: signupDraft.organizationName || 'TechVision Solutions',
        organizationType: signupDraft.organizationType || 'Company',
        industry: signupDraft.industry || 'Technology',
        country: signupDraft.country || 'Algeria',
        website: signupDraft.website,
        phone,
        description,
      },
      {
        onSuccess: () => {
          navigation.navigate('SignupSuccess');
        },
        onError: (err) => {
          Alert.alert(
            'Profile Error',
            err instanceof ApiError ? err.message : 'Unable to save organization info.'
          );
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 16 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center px-[10px]">
          <View className="w-[220px] h-[220px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/complete-profile-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[28px] font-bold text-black text-center mb-5">
            Additional Information
          </Text>

          <View className="w-full px-[22px] gap-[20px]">
            <View className="w-full gap-[14px]">
              <TextField
                placeholder="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                rightIcon={<FigmaIcon name="call" />}
              />

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setLogoUploaded(!logoUploaded)}
                className="w-full h-[60px] bg-white rounded-[24px] px-[22px] flex-row items-center justify-between"
                style={{
                  borderWidth: 0.876,
                  borderColor: '#E1E3E4',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 7 },
                  shadowOpacity: 0.04,
                  shadowRadius: 13,
                  elevation: 2,
                }}
              >
                <Text className={`text-[14px] font-semibold ${logoUploaded ? 'text-[#0F172A]' : 'text-[#9CA3AF]'}`}>
                  {logoUploaded ? 'Organization Logo (Uploaded) ✓' : 'Organization Logo'}
                </Text>
                <FigmaIcon name="image" color={logoUploaded ? '#7E5DF6' : '#9CA3AF'} />
              </TouchableOpacity>

              <TextField
                placeholder="Short Description"
                value={description}
                onChangeText={setDescription}
                tall
                rightIcon={<FigmaIcon name="location" />}
              />

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setAgreedTerms(!agreedTerms)}
                className="bg-white rounded-[24px] p-[12px] flex-row items-center justify-between"
              >
                <Text className="text-[14px] text-black">
                  {'Agree to Terms & Conditions'}
                </Text>
                <View
                  className="w-4 h-4 rounded-[4px] border-2 items-center justify-center"
                  style={{
                    borderColor: agreedTerms ? '#7E5DF6' : '#9CA3AF',
                    backgroundColor: agreedTerms ? '#7E5DF6' : 'transparent',
                  }}
                >
                  {agreedTerms && <Check size={11} color="#FFFFFF" strokeWidth={3} />}
                </View>
              </TouchableOpacity>
            </View>

            <View className="flex-row items-center justify-center gap-[16px]">
              <Button
                title="return"
                onPress={() => navigation.goBack()}
                variant="outline"
                style={{ width: 116 }}
              />
              <Button
                title="Create Account"
                onPress={handleCreateAccount}
                variant="primary"
                loading={completeMutation.isPending}
                style={{ flex: 1 }}
              />
            </View>
          </View>

          <View className="mt-5">
            <PaginationDots total={6} activeIndex={4} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
