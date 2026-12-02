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
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useProviderChallengesQuery } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import {
  resetProviderDraft,
  setSelectedProviderChallengeId,
} from '@/store/slices/challengesSlice';

const TYPE_FILTERS = ['All Types', 'AI & Robotics', 'IoT', 'FinTech'];
const STATUS_FILTERS = ['All Status (7)', 'Published', 'Draft', 'Pending'];

export const ProviderAllChallengesScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('All Status (7)');

  const { data: challenges = [] } = useProviderChallengesQuery(
    search,
    selectedType,
    selectedStatus
  );

  const handleOpenDetails = (challengeId: string) => {
    dispatch(setSelectedProviderChallengeId(challengeId));
    navigation.navigate('ProviderChallengeDetails', { challengeId });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Provider Challenges" showBack={false} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Button
          title="+ Create New Challenge"
          onPress={() => {
            dispatch(resetProviderDraft());
            navigation.navigate('ProviderCreateStep1');
          }}
          fullWidth
          size="lg"
        />

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Search size={18} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search challenges by name..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <SlidersHorizontal size={18} color="#7E5DF6" />
        </View>

        {/* Type Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {TYPE_FILTERS.map((item) => {
            const active = selectedType === item;
            return (
              <TouchableOpacity
                key={item}
                onPress={() => setSelectedType(item)}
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
        </ScrollView>

        {/* Status Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {STATUS_FILTERS.map((item) => {
            const active = selectedStatus === item;
            return (
              <TouchableOpacity
                key={item}
                onPress={() => setSelectedStatus(item)}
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
        </ScrollView>

        {/* Challenge Cards */}
        {challenges.length === 0 ? (
          <EmptyState
            title="No Challenges Created"
            description="You haven't created any challenges yet, or none match your selected filters."
            actionLabel="Create Challenge"
            onAction={() => {
              dispatch(resetProviderDraft());
              navigation.navigate('ProviderCreateStep1');
            }}
          />
        ) : (
          challenges.map((item) => {
            const isPublished = item.status === 'Published';
            const isPending = item.status === 'Pending';

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                onPress={() => handleOpenDetails(item.id)}
                style={styles.challengeCard}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.categoryLabel}>{item.category}</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      isPublished
                        ? styles.badgePublished
                        : isPending
                        ? styles.badgePending
                        : styles.badgeDraft,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        isPublished
                          ? styles.badgeTextPublished
                          : isPending
                          ? styles.badgeTextPending
                          : styles.badgeTextDraft,
                      ]}
                    >
                      {isPending ? 'Pending Review' : item.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.challengeTitle}>{item.title}</Text>
                <Text style={styles.challengeMeta}>
                  {item.teamsCount} Teams · {item.submissionsCount} Submissions · {item.closesLabel}
                </Text>
              </TouchableOpacity>
            );
          })
        )}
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
    paddingHorizontal: 24,
    paddingTop: 12,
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
  chipsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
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
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12.5,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipTextIdle: {
    color: '#374151',
  },
  challengeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryLabel: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgePublished: {
    backgroundColor: 'rgba(22,163,74,0.14)',
  },
  badgePending: {
    backgroundColor: 'rgba(181,203,252,0.4)',
  },
  badgeDraft: {
    backgroundColor: '#EBE5F7',
  },
  statusBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
  },
  badgeTextPublished: {
    color: '#16A34A',
  },
  badgeTextPending: {
    color: '#000000',
  },
  badgeTextDraft: {
    color: '#7E5DF6',
  },
  challengeTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  challengeMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
});
