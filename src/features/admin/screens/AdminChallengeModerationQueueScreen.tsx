import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAdminModerationQueueQuery } from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';

type ChallengeFilter = 'ALL' | 'PENDING_REVIEW' | 'PUBLISHED' | 'REJECTED' | 'DRAFT';

const FILTERS: Array<{ key: ChallengeFilter; label: string }> = [
  { key: 'ALL', label: 'All' },
  { key: 'PENDING_REVIEW', label: 'Pending Review' },
  { key: 'PUBLISHED', label: 'Published' },
  { key: 'REJECTED', label: 'Rejected' },
  { key: 'DRAFT', label: 'Draft' },
];

export const AdminChallengeModerationQueueScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [statusFilter, setStatusFilter] = useState<ChallengeFilter>('ALL');
  const { data: queue = [], isLoading } = useAdminModerationQueueQuery(statusFilter);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Admin Challenges"
        showBack={navigation.canGoBack()}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Challenges ({queue.length})
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTERS.map((f) => {
            const active = statusFilter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                onPress={() => setStatusFilter(f.key)}
                style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
              >
                <Text
                  style={[
                    styles.chipText,
                    active ? styles.chipTextActive : styles.chipTextIdle,
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {!isLoading && queue.length === 0 ? (
          <EmptyState
            title="No Challenges Found"
            description="No challenges match this status filter right now."
            actionLabel={statusFilter !== 'ALL' ? 'Show All Challenges' : undefined}
            onAction={statusFilter !== 'ALL' ? () => setStatusFilter('ALL') : undefined}
          />
        ) : (
          queue.map((item) => {
            const isApproved = item.status === 'Approved';
            const isRejected = item.status === 'Rejected';
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.topRow}>
                  <Text style={styles.titleText} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <View
                    style={[
                      styles.pendingBadge,
                      isApproved
                        ? styles.approvedBadge
                        : isRejected
                        ? styles.rejectedBadge
                        : null,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pendingText,
                        isApproved
                          ? styles.approvedText
                          : isRejected
                          ? styles.rejectedText
                          : null,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>

                <View style={{ gap: 2 }}>
                  <Text style={styles.metaText}>{item.providerAndFee}</Text>
                  <Text style={styles.metaText}>{item.submittedAgo}</Text>
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation.navigate('AdminChallengeReviewDetails', {
                      challengeId: item.id,
                    })
                  }
                  style={styles.reviewBtn}
                >
                  <Text style={styles.reviewBtnText}>Review Challenge</Text>
                </TouchableOpacity>
              </View>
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
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#0F172A',
  },
  chipsRow: {
    gap: 8,
  },
  chip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 999,
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: '#7E5DF6',
  },
  chipIdle: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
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
    color: '#111827',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  titleText: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  pendingBadge: {
    backgroundColor: 'rgba(181,203,252,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  approvedBadge: {
    backgroundColor: '#DCFCE7',
  },
  rejectedBadge: {
    backgroundColor: '#FEE2E2',
  },
  pendingText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#1E3A8A',
  },
  approvedText: {
    color: '#15803D',
  },
  rejectedText: {
    color: '#DC2626',
  },
  metaText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  reviewBtn: {
    height: 42,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  reviewBtnText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#FFFFFF',
  },
});
