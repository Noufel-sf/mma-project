import React from 'react';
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
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useProviderDashboardQuery } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import {
  resetProviderDraft,
  setSelectedProviderChallengeId,
} from '@/store/slices/challengesSlice';

export const ProviderHomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { data: dashboard } = useProviderDashboardQuery();

  const orgName = dashboard?.organizationName ?? 'TechVision Solutions';
  const challenges = dashboard?.challenges ?? [];

  const handleCreateChallenge = () => {
    dispatch(resetProviderDraft());
    navigation.navigate('ProviderCreateStep1');
  };

  const handleOpenChallenge = (challengeId: string, isDraft: boolean) => {
    dispatch(setSelectedProviderChallengeId(challengeId));
    if (isDraft) {
      navigation.navigate('ProviderEditChallenge', { challengeId });
    } else {
      navigation.navigate('ProviderChallengeDetails', { challengeId });
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Provider Console" showBack={false} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Organization Card */}
        <View style={styles.orgCard}>
          <View style={styles.orgHeaderRow}>
            <View style={styles.orgTitleBlock}>
              <Text style={styles.orgName}>{orgName}</Text>
              <Text style={styles.orgSub}>Verified Organization · Algiers, DZ</Text>
            </View>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>Challenge Provider</Text>
            </View>
          </View>
        </View>

        {/* 2x2 KPI Grid */}
        <View style={styles.kpiGrid}>
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{dashboard?.publishedCount ?? 5}</Text>
              <Text style={styles.kpiLabel}>Published</Text>
            </View>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{dashboard?.submissionsCount ?? 0}</Text>
              <Text style={styles.kpiLabel}>Submissions</Text>
            </View>
          </View>
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>
                {dashboard?.draftsAndReviewCount ?? 0}
              </Text>
              <Text style={styles.kpiLabel}>Drafts & Review</Text>
            </View>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>
                {dashboard?.evaluatedPercent ?? 0}%
              </Text>
              <Text style={styles.kpiLabel}>Evaluated</Text>
            </View>
          </View>
        </View>

        <Button
          title="+ Create New Challenge"
          onPress={handleCreateChallenge}
          fullWidth
          size="lg"
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Challenges & Status</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Main', { screen: 'Challenges' })}
          >
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {challenges.length === 0 ? (
          <EmptyState
            title="No Challenges Yet"
            description="Create your first challenge to start receiving solutions from participants."
            actionLabel="Create Challenge"
            onAction={handleCreateChallenge}
          />
        ) : (
          challenges.slice(0, 3).map((item) => {
            const isPublished = item.status === 'Published';
            const isPending = item.status === 'Pending';
            const isDraft = item.status === 'Draft';

            return (
              <View key={item.id} style={styles.challengeCard}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.challengeTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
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

                <Text style={styles.challengeMeta}>
                  {item.category} · {item.teamsCount} Teams · {item.submissionsCount} Submissions
                </Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleOpenChallenge(item.id, isDraft)}
                  style={styles.cardActionButton}
                >
                  <Text style={styles.cardActionText}>
                    {isDraft ? 'Continue Edit' : 'Manage'}
                  </Text>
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
  orgCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  orgHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  orgTitleBlock: {
    flex: 1,
    gap: 2,
  },
  orgName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  orgSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12.5,
    color: '#5A6270',
  },
  roleBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  roleBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#7E5DF6',
  },
  kpiGrid: {
    gap: 12,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 12,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
  },
  kpiValue: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#7E5DF6',
  },
  kpiLabel: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13,
    color: '#5A6270',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  seeAllText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#7E5DF6',
  },
  challengeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  challengeTitle: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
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
  challengeMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  cardActionButton: {
    height: 42,
    borderRadius: 20,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardActionText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#7E5DF6',
  },
});
