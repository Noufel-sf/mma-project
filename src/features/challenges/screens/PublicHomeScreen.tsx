import React, { useState } from 'react';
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
import { EmptyState } from '@/components/ui/EmptyState';
import { useChallengesQuery } from '@/hooks/queries/useChallengesQueries';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const categories = ['All', 'AI & Data', 'FinTech', 'Health'] as const;

export const PublicHomeScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { data } = useChallengesQuery({ category: selectedCategory, limit: 4 });

  const visibleChallenges = (data?.items ?? []).map((item) => ({
    id: item.id,
    category: item.category,
    status: item.status,
    title: item.title,
    meta: `by ${item.providerName} · Deadline ${item.deadline}`,
    reward: item.reward,
    cta: item.status === 'Closed' ? 'View Archive' : 'View Details',
  }));

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 108, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View className="items-start gap-[14px]">
          <View className="bg-[#EBE5F7] px-[12px] py-[5px] rounded-full">
            <Text className="text-[#7E5DF6] text-[12px] font-semibold">
              Open Innovation Platform · Algeria
            </Text>
          </View>

          <Text className="text-[30px] font-bold text-black leading-[36px]">
            Challenge. Build. Innovate.
          </Text>

          <Text className="text-[15px] font-medium text-[#5A6270] leading-[22px]">
            {'Point 43 connects skilled Solution Seekers with organizations to solve real-world technical & creative challenges.'}
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-[12px]">
          <Button
            title="Explore Challenges"
            onPress={() => navigation.navigate('Main', { screen: 'Challenges' })}
            variant="primary"
            style={{ flex: 1.3, paddingHorizontal: 16 }}
            textStyle={{ fontSize: 16 }}
          />
          <Button
            title="How It Works"
            onPress={() => navigation.navigate('HowItWorks')}
            variant="outline"
            style={{ flex: 1, paddingHorizontal: 14 }}
            textStyle={{ fontSize: 15 }}
          />
        </View>

        {/* KPI Cards */}
        <View className="flex-row gap-[12px]">
          <View
            className="flex-1 bg-white border border-[#E8EFF3] rounded-[20px] p-[16px]"
            style={{ elevation: 1 }}
          >
            <Text className="text-[24px] font-bold text-[#7E5DF6]">140+</Text>
            <Text className="text-[14px] font-medium text-[#5A6270]">Live Challenges</Text>
          </View>
          <View
            className="flex-1 bg-white border border-[#E8EFF3] rounded-[20px] p-[16px]"
            style={{ elevation: 1 }}
          >
            <Text className="text-[24px] font-bold text-[#7E5DF6]">4,800+</Text>
            <Text className="text-[14px] font-medium text-[#5A6270]">Active Solvers</Text>
          </View>
        </View>

        {/* Browse Categories */}
        <Text className="text-[20px] font-bold text-black">
          Browse Categories
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(cat)}
                className={`px-[14px] py-[6px] rounded-full ${
                  isSelected ? 'bg-[#7E5DF6]' : 'bg-white border border-[#E8EFF3]'
                }`}
              >
                <Text className={`text-[13px] ${isSelected ? 'text-white' : 'text-black'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Challenges */}
        <Text className="text-[20px] font-bold text-black">
          Featured Challenges
        </Text>

        <View className="gap-[16px]">
          {visibleChallenges.length === 0 ? (
            <EmptyState
              title="No Challenges Available"
              description={
                selectedCategory === 'All'
                  ? 'No challenges have been published yet. Check back soon or explore how Point 43 works.'
                  : `No challenges found in "${selectedCategory}". Try another category.`
              }
              actionLabel={selectedCategory === 'All' ? 'Browse Feed' : 'Show All'}
              onAction={() =>
                selectedCategory === 'All'
                  ? navigation.navigate('Main', { screen: 'Feed' })
                  : setSelectedCategory('All')
              }
            />
          ) : (
            visibleChallenges.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.88}
                onPress={() => navigation.navigate('ChallengeDetail', { challengeId: item.id })}
                className="bg-white border border-[#E8EFF3] rounded-[24px] p-[18px] gap-[12px]"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.04,
                  shadowRadius: 10,
                  elevation: 2,
                }}
              >
                <View className="flex-row items-center justify-between">
                  <View className="bg-[#EBE5F7] px-[10px] py-[4px] rounded-full">
                    <Text className="text-[#7E5DF6] text-[12px] font-semibold">
                      {item.category}
                    </Text>
                  </View>
                  <View
                    className="px-[10px] py-[4px] rounded-full"
                    style={{ backgroundColor: 'rgba(22, 163, 74, 0.14)' }}
                  >
                    <Text className="text-[#16A34A] text-[12px] font-semibold">
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text className="text-[18px] font-bold text-black">
                  {item.title}
                </Text>

                <Text className="text-[13px] font-medium text-[#5A6270]">
                  {item.meta}
                </Text>

                <View className="flex-row items-center justify-between pt-1">
                  <Text className="text-[14px] font-bold text-[#7E5DF6]">
                    {item.reward}
                  </Text>
                  <View className="bg-[#7E5DF6] px-[14px] py-[6px] rounded-full">
                    <Text className="text-white text-[13px] font-semibold">
                      {item.cta}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Footer Brand Card */}
        <View className="bg-white border border-[#E8EFF3] rounded-[24px] p-[16px]">
          <Text className="text-[14px] font-bold text-black">
            Point.43 · Challenge . Build . Innovate
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
