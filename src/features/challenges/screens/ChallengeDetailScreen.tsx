import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ArrowLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'ChallengeDetail'>;

export const ChallengeDetailScreen: React.FC<Props> = ({ navigation }) => {
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    setJoined(true);
    Alert.alert(
      'Joined Challenge',
      'You have joined Smart Urban Mobility Optimizer. Good luck!'
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Top Header */}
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
        {/* Title Card */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[8px]"
          style={{ elevation: 2 }}
        >
          <View className="flex-row gap-[8px]">
            <View className="bg-[#EBE5F7] px-[10px] py-[4px] rounded-full">
              <Text className="text-[#7E5DF6] text-[12px] font-semibold">
                AI & Data
              </Text>
            </View>
            <View
              className="px-[10px] py-[4px] rounded-full"
              style={{ backgroundColor: 'rgba(22, 163, 74, 0.14)' }}
            >
              <Text className="text-[#16A34A] text-[12px] font-semibold">
                Published
              </Text>
            </View>
          </View>

          <Text className="text-[22px] font-bold text-black">
            Smart Urban Mobility Optimizer
          </Text>
          <Text className="text-[14px] font-medium text-[#5A6270]">
            Hosted by TechVision Algeria · Teams of 1–4 members
          </Text>
        </View>

        {/* Problem Statement Card */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[8px]"
          style={{ elevation: 2 }}
        >
          <Text className="text-[18px] font-bold text-black">
            Problem Statement
          </Text>
          <Text className="text-[14px] text-[#5A6270] leading-[20px]">
            Design an algorithmic routing engine that predicts urban bus congestion in Algiers and reduces commuter wait times by 20%.
          </Text>

          <Text className="text-[16px] font-bold text-black mt-2">
            {'Requirements & Deliverables'}
          </Text>
          <View className="gap-[3px]">
            <Text className="text-[14px] text-[#5A6270]">
              • Source code repository + API documentation
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              • Evaluation notebook with benchmark metrics
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              • 5-slide architecture deck (PDF)
            </Text>
          </View>
        </View>

        {/* Key Details Card */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[10px]"
          style={{ elevation: 2 }}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Submission Deadline</Text>
            <Text className="text-[13px] text-[#7E5DF6]">Dec 18, 2026 · 23:59</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Grand Prize</Text>
            <Text className="text-[13px] text-[#7E5DF6]">250,000 DZD + Paid Internship</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">{'Brief & Dataset'}</Text>
            <Text className="text-[13px] text-[#7E5DF6]">mobility_brief_v2.pdf (4.2 MB)</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[14px] font-semibold text-black">Participation Rules</Text>
            <Text className="text-[13px] text-[#7E5DF6]">Open to verified Seekers · Max 4/team</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="gap-[14px] mt-1">
          <Button
            title={joined ? 'Joined ✓' : 'Join This Challenge'}
            onPress={handleJoin}
            disabled={joined}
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
