import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Search, SlidersHorizontal } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const filterTabs = ['All (24)', 'Engineering', 'UI/UX', 'AI'] as const;

const openChallenges = [
  {
    id: 'ch-1',
    category: 'AI & Data',
    status: 'Published',
    title: 'Smart Urban Mobility Optimizer',
    meta: 'by TechVision Algeria · Deadline Dec 18, 2026',
    reward: '250,000 DZD + Internship',
    cta: 'View Details',
  },
  {
    id: 'ch-2',
    category: 'UI/UX',
    status: 'Published',
    title: 'Accessible Telehealth Triage Flow',
    meta: 'by MedLink DZ · Deadline Dec 29, 2026',
    reward: '180,000 DZD + Certificate',
    cta: 'View Details',
  },
  {
    id: 'ch-3',
    category: 'CleanTech',
    status: 'Closed',
    title: 'Solar Microgrid Load Predictor',
    meta: 'by TechVision Algeria · Deadline Nov 10, 2026',
    reward: '300,000 DZD',
    cta: 'View Archive',
  },
];

export const ChallengesFeedScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All (24)');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = openChallenges.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedFilter === 'All (24)') return matchesSearch;
    if (selectedFilter === 'AI') return matchesSearch && c.category.includes('AI');
    return matchesSearch && c.category === selectedFilter;
  });

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Top Header */}
      <View className="px-6 py-4 items-center border-b border-[#F3F4F6]">
        <Text className="text-[18px] font-semibold text-black">
          Challenge Listing
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 108, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-[6px]">
          <Text className="text-[26px] font-bold text-black">
            Open Challenges
          </Text>
          <Text className="text-[14px] text-[#5A6270]">
            Browse active challenges before signing in.
          </Text>
        </View>

        {/* Search Bar */}
        <View
          className="bg-white rounded-[24px] px-[18px] flex-row items-center justify-between"
          style={{
            height: 54,
            borderWidth: 1,
            borderColor: '#E1E3E4',
            elevation: 2,
          }}
        >
          <View className="flex-row items-center gap-[10px] flex-1">
            <Search size={18} color="#9CA3AF" />
            <TextInput
              placeholder="Search challenges, skills, teams..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 text-[14px] font-semibold text-black py-0"
            />
          </View>
          <SlidersHorizontal size={18} color="#9CA3AF" />
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {filterTabs.map((tab) => {
            const isSelected = selectedFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                activeOpacity={0.8}
                onPress={() => setSelectedFilter(tab)}
                className={`px-[14px] py-[6px] rounded-full ${
                  isSelected ? 'bg-[#7E5DF6]' : 'bg-white border border-[#E8EFF3]'
                }`}
              >
                <Text className={`text-[13px] ${isSelected ? 'text-white' : 'text-black'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Challenge Cards */}
        <View className="gap-[16px]">
          {filtered.map((item) => {
            const isClosed = item.status === 'Closed';
            return (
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
                    style={{
                      backgroundColor: isClosed
                        ? 'rgba(107, 114, 128, 0.14)'
                        : 'rgba(22, 163, 74, 0.14)',
                    }}
                  >
                    <Text
                      className="text-[12px] font-semibold"
                      style={{ color: isClosed ? '#6B7280' : '#16A34A' }}
                    >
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
            );
          })}
        </View>

        {/* Pagination Bar */}
        <View
          className="bg-white border border-[#E8EFF3] rounded-[20px] px-[14px] flex-row items-center justify-between"
          style={{ height: 44 }}
        >
          <TouchableOpacity onPress={() => setPage((p) => Math.max(1, p - 1))}>
            <Text className="text-[13px] font-semibold text-[#9CA3AF]">Prev</Text>
          </TouchableOpacity>

          <View className="flex-row gap-[6px]">
            {[1, 2, 3, 4].map((num) => (
              <TouchableOpacity
                key={num}
                onPress={() => setPage(num)}
                className={`px-[10px] py-[3px] rounded-full ${
                  page === num ? 'bg-[#7E5DF6]' : 'bg-[#F2F4F8]'
                }`}
              >
                <Text
                  className={`text-[12px] font-semibold ${
                    page === num ? 'text-white' : 'text-[#5A6270]'
                  }`}
                >
                  {num}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity onPress={() => setPage((p) => Math.min(4, p + 1))}>
            <Text className="text-[13px] font-semibold text-[#7E5DF6]">Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
