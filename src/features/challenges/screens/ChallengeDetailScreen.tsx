import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import {
  useChallengeDetailQuery,
  useJoinChallengeMutation,
} from '@/hooks/queries/useChallengesQueries';
import { ApiError } from '@/services/api/client';
import { ArrowLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'ChallengeDetail'>;

export const ChallengeDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const challengeId = route?.params?.challengeId || 'ch-1';
  const { data: challenge, isLoading } = useChallengeDetailQuery(challengeId);
  const joinMutation = useJoinChallengeMutation(challengeId);
  const [joinedLocal, setJoinedLocal] = useState(false);

  const isJoined = challenge?.joined || joinedLocal;

  const handleJoin = () => {
    joinMutation.mutate(undefined, {
      onSuccess: () => {
        setJoinedLocal(true);
        Alert.alert(
          'Joined Challenge',
          `You have joined ${challenge?.title || 'this challenge'}. Good luck!`
        );
      },
      onError: (err) => {
        Alert.alert(
          'Unable to Join',
          err instanceof ApiError
            ? err.message
            : 'Please sign in to join this challenge.'
        );
      },
    });
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      <View className="flex-row items-center justify-between px-6 py-4 border-b border-[#F3F4F6]">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-9 h-9 rounded-full bg-[#F3F4F6] items-center justify-center"
        >
          <ArrowLeft size={18} color="#000000" />
        </TouchableOpacity>
        <Text className="text-[18px] font-semibold text-black">
          Challenge Details
        </Text>
        <View className="w-9" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {isLoading && !challenge ? (
          <View className="py-10 items-center">
            <ActivityIndicator size="small" color="#7E5DF6" />
          </View>
        ) : null}

        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[8px]"
          style={{ elevation: 2 }}
        >
          <View className="flex-row gap-[8px]">
            <View className="bg-[#EBE5F7] px-[10px] py-[4px] rounded-full">
              <Text className="text-[#7E5DF6] text-[12px] font-semibold">
                {challenge?.category || 'AI & Data'}
              </Text>
            </View>
            <View
              className="px-[10px] py-[4px] rounded-full"
              style={{ backgroundColor: 'rgba(22, 163, 74, 0.14)' }}
            >
              <Text className="text-[#16A34A] text-[12px] font-semibold">
                {challenge?.status || 'Published'}
              </Text>
            </View>
          </View>

          <Text className="text-[22px] font-bold text-black">
            {challenge?.title || 'Smart Urban Mobility Optimizer'}
          </Text>
          <Text className="text-[14px] font-medium text-[#5A6270]">
            Hosted by {challenge?.providerName || 'TechVision Algeria'} · {challenge?.teamSizeLabel || 'Teams of 1–4 members'}
          </Text>
        </View>

        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[8px]"
          style={{ elevation: 2 }}
        >
          <Text className="text-[18px] font-bold text-black">
            Problem Statement
          </Text>
          <Text className="text-[14px] text-[#5A6270] leading-[20px]">
            {challenge?.description ||
              'Design an algorithmic routing engine that predicts urban bus congestion in Algiers and reduces commuter wait times by 20%.'}
          </Text>

          <Text className="text-[16px] font-bold text-black mt-2">
            {'Requirements & Deliverables'}
          </Text>
          <View className="gap-[3px]">
            {(
              challenge?.requirements ?? [
                'Source code repository + API documentation',
                'Evaluation notebook with benchmark metrics',
                '5-slide architecture deck (PDF)',
              ]
            ).map((req, idx) => (
              <Text key={idx} className="text-[14px] text-[#5A6270]">
                • {req}
              </Text>
            ))}
          </View>
        </View>

        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[10px]"
          style={{ elevation: 2 }}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Submission Deadline</Text>
            <Text className="text-[13px] text-[#7E5DF6]">
              {challenge?.deadline || 'Dec 18, 2026 · 23:59'}
            </Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Grand Prize</Text>
            <Text className="text-[13px] text-[#7E5DF6]">
              {challenge?.reward || '250,000 DZD + Paid Internship'}
            </Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">{'Brief & Dataset'}</Text>
            <Text className="text-[13px] text-[#7E5DF6]">
              {challenge?.briefFile || 'mobility_brief_v2.pdf (4.2 MB)'}
            </Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Participation Rules</Text>
            <Text className="text-[13px] text-[#7E5DF6]">
              {challenge?.rules || 'Open to verified Seekers · Max 4/team'}
            </Text>
          </View>
        </View>

        <View className="gap-[14px] mt-1">
          <Button
            title={isJoined ? 'Joined ✓' : 'Join This Challenge'}
            onPress={handleJoin}
            loading={joinMutation.isPending}
            disabled={isJoined}
            variant="primary"
            fullWidth
            size="lg"
          />
          <Button
            title="Sign In to Participate"
            onPress={() => navigation.navigate('Login')}
            variant="outline"
            fullWidth
            size="lg"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
