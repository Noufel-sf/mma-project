import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { OptionCard } from '@/components/ui/OptionCard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateSignupDraft } from '@/store/slices/authSlice';
import { useCompleteParticipantMutation } from '@/hooks/queries/useProfileQueries';
import { ApiError } from '@/services/api/client';
import { Check } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'ProfessionalBackground'>;

const skillOptions = [
  'UI/UX Design',
  'Web Development',
  'Mobile Development',
  'Artificial Intelligence',
  'Data Science',
  'Project Management',
  'Research',
  'Problem Solving',
];

const interestOptions = [
  'Technology',
  'Healthcare',
  'Education',
  'Environment',
  'Scientific Research',
  'Entrepreneurship',
  'Innovation',
];

export const ProfessionalBackgroundScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const signupDraft = useAppSelector((state) => state.auth.signupDraft);
  const completeMutation = useCompleteParticipantMutation();

  const [selectedSkills, setSelectedSkills] = useState<string[]>(['UI/UX Design']);
  const [otherSkill, setOtherSkill] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Technology']);
  const [otherInterest, setOtherInterest] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const handleNext = () => {
    if (!agreedTerms) {
      Alert.alert('Terms & Conditions', 'Please agree to the Terms & Conditions to continue.');
      return;
    }

    const skills = otherSkill.trim()
      ? [...selectedSkills, otherSkill.trim()]
      : selectedSkills;
    const interests = otherInterest.trim()
      ? [...selectedInterests, otherInterest.trim()]
      : selectedInterests;

    dispatch(updateSignupDraft({ skills, interests }));

    completeMutation.mutate(
      {
        ...signupDraft,
        skills,
        interests,
      },
      {
        onSuccess: () => {
          navigation.navigate('SignupSuccess');
        },
        onError: (err) => {
          Alert.alert(
            'Profile Submission Error',
            err instanceof ApiError ? err.message : 'Unable to save profile.'
          );
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full gap-[14px]">
          <Text className="text-[20px] font-bold text-black">
            C. Skills
          </Text>

          <View className="flex-row flex-wrap justify-between gap-y-[8px]">
            {skillOptions.map((skill) => (
              <OptionCard
                key={skill}
                label={skill}
                selected={selectedSkills.includes(skill)}
                onPress={() => toggleItem(selectedSkills, setSelectedSkills, skill)}
                style={{ width: '48.8%' }}
              />
            ))}
          </View>

          <View
            className="w-full bg-white rounded-[20px] px-[13px] justify-center"
            style={{ height: 46, borderWidth: 1, borderColor: '#9CA3AF' }}
          >
            <TextInput
              placeholder="Other"
              placeholderTextColor="#9CA3AF"
              value={otherSkill}
              onChangeText={setOtherSkill}
              className="text-[14px] font-semibold text-black py-0"
            />
          </View>

          <Text className="text-[20px] font-bold text-black mt-2">
            D. Interests
          </Text>

          <View className="flex-row flex-wrap justify-between gap-y-[8px]">
            {interestOptions.map((interest) => (
              <OptionCard
                key={interest}
                label={interest}
                selected={selectedInterests.includes(interest)}
                onPress={() => toggleItem(selectedInterests, setSelectedInterests, interest)}
                style={{ width: '48.8%' }}
              />
            ))}
          </View>

          <View
            className="w-full bg-white rounded-[20px] px-[13px] justify-center"
            style={{ height: 46, borderWidth: 1, borderColor: '#9CA3AF' }}
          >
            <TextInput
              placeholder="Other"
              placeholderTextColor="#9CA3AF"
              value={otherInterest}
              onChangeText={setOtherInterest}
              className="text-[14px] font-semibold text-black py-0"
            />
          </View>

          {/* Agree to Terms & Conditions */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setAgreedTerms(!agreedTerms)}
            className="bg-white rounded-[24px] p-[12px] flex-row items-center justify-between mt-1"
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

        <View className="items-center gap-[12px] mt-6">
          <View className="flex-row items-center justify-center gap-[20px]">
            <Button
              title="return"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ width: 126 }}
            />
            <Button
              title="next"
              onPress={handleNext}
              variant="primary"
              loading={completeMutation.isPending}
              style={{ width: 116 }}
            />
          </View>

          <PaginationDots total={7} activeIndex={5} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
