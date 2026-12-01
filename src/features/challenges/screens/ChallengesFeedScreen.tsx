import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { useChallengesQuery } from '@/hooks/queries/useChallengesQueries';
import { Search, SlidersHorizontal } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const filterTabs = ['All', 'Engineering', 'UI/UX', 'AI'] as const;

export const ChallengesFeedScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, isRefetching, refetch } = useChallengesQuery({
    category: selectedFilter,
    search: searchQuery,
    page,
  });

  const filtered = data?.items ?? [];

  const totalPages = data?.totalPages ?? 1;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      <View className="px-6 py-4 items-center border-b border-[#F3F4F6]">
        <Text className="text-[18px] font-semibold text-black">
          Challenge Listing
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 108, gap: 16 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              void refetch();
            }}
            tintColor="#7E5DF6"
          />
        }
      >
        <View className="gap-[6px]">
          <Text className="text-[26px] font-bold text-black">
            Open Challenges
          </Text>
          <Text className="text-[14px] text-[#5A6270]">
            Browse active challenges before signing in.
          </Text>
        </View>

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
              onChangeText={(val) => {
                setSearchQuery(val);
                setPage(1);
              }}
              className="flex-1 text-[14px] font-semibold text-black py-0"
            />
          </View>
          <SlidersHorizontal size={18} color="#9CA3AF" />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {filterTabs.map((tab) => {
            const isSelected = selectedFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedFilter(tab);
                  setPage(1);
                }}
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

        {isLoading && !data ? (
          <View className="py-8 items-center">
            <ActivityIndicator size="small" color="#7E5DF6" />
          </View>
        ) : null}

        <View className="gap-[16px]">
          {!isLoading && filtered.length === 0 ? (
            <EmptyState
              title="No Challenges Found"
              description={
                searchQuery.trim() || selectedFilter !== 'All'
                  ? 'No challenges match your current search or filter.'
                  : 'There are no published challenges right now. Pull down to refresh.'
              }
              actionLabel={
                searchQuery.trim() || selectedFilter !== 'All'
                  ? 'Reset Filters'
                  : 'Refresh'
              }
              onAction={() => {
                if (searchQuery.trim() || selectedFilter !== 'All') {
                  setSearchQuery('');
                  setSelectedFilter('All');
                  setPage(1);
                } else {
                  refetch();
                }
              }}
            />
          ) : (
            filtered.map((item) => {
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
                    by {item.providerName} · Deadline {item.deadline}
                  </Text>

                  <View className="flex-row items-center justify-between pt-1">
                    <Text className="text-[14px] font-bold text-[#7E5DF6]">
                      {item.reward}
                    </Text>
                    <View className="bg-[#7E5DF6] px-[14px] py-[6px] rounded-full">
                      <Text className="text-white text-[13px] font-semibold">
                        {isClosed ? 'View Archive' : 'View Details'}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {filtered.length > 0 ? (
          <View
            className="bg-white border border-[#E8EFF3] rounded-[20px] px-[14px] flex-row items-center justify-between"
            style={{ height: 44 }}
          >
          <TouchableOpacity onPress={() => setPage((p) => Math.max(1, p - 1))}>
            <Text className="text-[13px] font-semibold text-[#9CA3AF]">Prev</Text>
          </TouchableOpacity>

          <View className="flex-row gap-[6px]">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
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

          <TouchableOpacity onPress={() => setPage((p) => Math.min(totalPages, p + 1))}>
            <Text className="text-[13px] font-semibold text-[#7E5DF6]">Next</Text>
          </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};
