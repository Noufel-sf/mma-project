import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantChallengesQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

const CATEGORIES = ['All', 'AI & Data', 'FinTech', 'Health', 'CleanTech'];
const REWARDS = ['Cash Prize', 'Internship', 'Certificate'];
const STATUSES = ['This Week', 'This Month', 'Published'];

export const ParticipantSearchFiltersScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [rewardType, setRewardType] = useState('Cash Prize');
  const [statusFilter, setStatusFilter] = useState('This Week');
  const [appliedCategory, setAppliedCategory] = useState('All');
  const [appliedReward, setAppliedReward] = useState<string | undefined>(undefined);

  const { data: challenges = [] } = useParticipantChallengesQuery(
    search,
    appliedCategory,
    appliedReward
  );

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setRewardType('Cash Prize');
    setStatusFilter('This Week');
    setAppliedCategory('All');
    setAppliedReward(undefined);
  };

  const handleApply = () => {
    setAppliedCategory(category);
    setAppliedReward(rewardType);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Search & Filters"
        showBack={navigation.canGoBack()}
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchBox}>
          <Search size={18} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search challenges, skills, teams..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <SlidersHorizontal size={18} color="#7E5DF6" />
        </View>

        <View style={styles.filterCard}>
          <Text style={styles.filterHeading}>Filter Challenges</Text>

          <Text style={styles.groupLabel}>Category</Text>
          <View style={styles.chipWrap}>
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      active ? styles.chipTextActive : styles.chipTextIdle,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.groupLabel}>Reward Type</Text>
          <View style={styles.chipWrap}>
            {REWARDS.map((item) => {
              const active = rewardType === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setRewardType(item)}
                  style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      active ? styles.chipTextActive : styles.chipTextIdle,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.groupLabel}>Deadline & Status</Text>
          <View style={styles.chipWrap}>
            {STATUSES.map((item) => {
              const active = statusFilter === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setStatusFilter(item)}
                  style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      active ? styles.chipTextActive : styles.chipTextIdle,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.filterActions}>
            <Button
              title="Reset"
              variant="outline"
              onPress={handleReset}
              style={{ width: 120 }}
            />
            <Button
              title={`Apply Filters (${challenges.length})`}
              onPress={handleApply}
              style={{ flex: 1 }}
            />
          </View>
        </View>

        {challenges.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('ParticipantChallengeDetails', {
                challengeId: item.id,
              })
            }
            style={styles.challengeCard}
          >
            <View style={styles.metaRow}>
              <View style={styles.catBadge}>
                <Text style={styles.catBadgeText}>{item.category}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>
              by {item.providerName} · Deadline {item.deadline}
            </Text>
            <View style={styles.cardFooter}>
              <Text style={styles.rewardText}>{item.reward}</Text>
              <View style={styles.ctaPill}>
                <Text style={styles.ctaPillText}>View Details</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 30,
    paddingTop: 8,
    paddingBottom: 120,
    gap: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E3E4',
    borderRadius: 24,
    height: 54,
    paddingHorizontal: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.04,
    shadowRadius: 13,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  filterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  filterHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  groupLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: '#7E5DF6',
    borderColor: '#7E5DF6',
  },
  chipIdle: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EFF3',
  },
  chipText: {
    fontFamily: 'Changa-Regular',
    fontSize: 12,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipTextIdle: {
    color: '#000000',
  },
  filterActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  challengeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  catBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  statusBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#16A34A',
  },
  cardTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  cardMeta: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13,
    color: '#5A6270',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#7E5DF6',
  },
  ctaPill: {
    backgroundColor: '#7E5DF6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  ctaPillText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#FFFFFF',
  },
});
