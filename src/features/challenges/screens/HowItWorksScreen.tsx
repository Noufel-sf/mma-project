import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ArrowLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'HowItWorks'>;

export const HowItWorksScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white/80 border-b border-[#F3F4F6]">
        {navigation.canGoBack() ? (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-9 h-9 rounded-full bg-[#F3F4F6] items-center justify-center"
          >
            <ArrowLeft size={18} color="#000000" />
          </TouchableOpacity>
        ) : (
          <View className="w-9" />
        )}
        <Text className="text-[18px] font-semibold text-black">
          About Point 43
        </Text>
        <View className="w-9" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 22, paddingBottom: 108, gap: 18 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-[28px] font-bold text-black">
          How Point.43 Works
        </Text>

        <Text className="text-[15px] font-medium text-[#5A6270] leading-[22px]">
          One mobile platform uniting companies with real engineering problems and talented solvers ready to build.
        </Text>

        {/* Solution Seekers Card */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[10px]"
          style={{ elevation: 2 }}
        >
          <View className="bg-[#EBE5F7] self-start px-[12px] py-[4px] rounded-full">
            <Text className="text-[#7E5DF6] text-[12px] font-semibold">
              For Solution Seekers (Participants)
            </Text>
          </View>

          <View className="gap-[4px]">
            <Text className="text-[14px] text-[#5A6270]">
              1. Discover vetted real-world challenges
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              2. Form agile teams or compete solo
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              {'3. Submit code, decks & earn verified certificates'}
            </Text>
          </View>
        </View>

        {/* Challenge Providers Card */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[10px]"
          style={{ elevation: 2 }}
        >
          <View
            className="self-start px-[12px] py-[4px] rounded-full"
            style={{ backgroundColor: 'rgba(181, 203, 252, 0.45)' }}
          >
            <Text className="text-black text-[12px] font-semibold">
              For Challenge Providers (Organizations)
            </Text>
          </View>

          <View className="gap-[4px]">
            <Text className="text-[14px] text-[#5A6270]">
              1. Publish structured challenges with clear rubrics
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              {'2. Review & score incoming team submissions'}
            </Text>
            <Text className="text-[14px] text-[#5A6270]">
              {'3. Select winners, award prizes & recruit talent'}
            </Text>
          </View>
        </View>

        <View className="gap-[14px] mt-2">
          <Button
            title="Create Your Account"
            onPress={() => navigation.navigate('AccountType')}
            variant="primary"
            fullWidth
            size="lg"
          />
          <Button
            title="Browse Open Challenges"
            onPress={() => navigation.navigate('Main', { screen: 'Challenges' })}
            variant="outline"
            fullWidth
            size="lg"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
