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
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantHomeQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantHomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: home } = useParticipantHomeQuery();

  const completion = home?.profileCompletion ?? 85;
  const challenge = home?.recommendedChallenge;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Participant Home"
        showBack={false}
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topTitleRow}>
          <Text style={styles.workspaceTitle}>Solver Workspace</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>Solution Seeker</Text>
          </View>
        </View>

        {/* Profile Completion Card */}
        <View style={styles.card}>
          <View style={styles.completionHeader}>
            <Text style={styles.completionLabel}>Profile Completion</Text>
            <Text style={styles.completionPercent}>{completion}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${completion}%` }]} />
          </View>
          <Text style={styles.completionSub}>
            Add a portfolio link to unlock direct team invites.
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('EditProfile')}
            style={styles.ghostButton}
          >
            <Text style={styles.ghostButtonText}>Complete Profile</Text>
          </TouchableOpacity>
        </View>

        {/* 2 KPI Cards */}
        <View style={styles.kpiRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantMyParticipations')}
            style={styles.kpiCard}
          >
            <Text style={styles.kpiValue}>{home?.joinedCount ?? 0}</Text>
            <Text style={styles.kpiLabel}>Joined Challenges</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantEvaluationResult', {})}
            style={styles.kpiCard}
          >
            <Text style={styles.kpiValue}>{home?.bestScore ?? '--'}</Text>
            <Text style={styles.kpiLabel}>Best Eval Score</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Deadline Card */}
        {challenge ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('ParticipantSubmitSolution', {
                challengeId: challenge.id,
              })
            }
            style={styles.card}
          >
            <Text style={styles.deadlineTitle}>
              {home?.upcomingDeadlineTitle ?? `Deadline · ${challenge.deadline}`}
            </Text>
            <Text style={styles.cardSub}>
              {home?.upcomingDeadlineDesc ?? challenge.title}
            </Text>
          </TouchableOpacity>
        ) : null}

        {/* Team Card */}
        {home?.featuredTeam ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('ParticipantTeamDetails', {
                teamId: home.featuredTeam!.id,
              })
            }
            style={styles.card}
          >
            <View style={styles.teamTop}>
              <Text style={styles.cardTitle}>{home.featuredTeam.name}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>{home.featuredTeam.role}</Text>
              </View>
            </View>
            <Text style={styles.teamChallenge}>
              {home.featuredTeam.challengeTitle}
            </Text>
            <Text style={styles.teamMembers}>
              {home.featuredTeam.membersSummary}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantCreateTeam')}
            style={styles.card}
          >
            <Text style={styles.cardTitle}>No Team Yet</Text>
            <Text style={styles.cardSub}>
              Create or join a team to collaborate on challenges.
            </Text>
          </TouchableOpacity>
        )}

        {/* New Team Invitation Card */}
        {home?.pendingInvitation ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantTeamInvitation')}
            style={styles.inviteCard}
          >
            <Text style={styles.inviteTitle}>
              New Team Invitation · {home.pendingInvitation.teamName}
            </Text>
            <Text style={styles.cardSub}>
              {home.pendingInvitation.inviterName} invited you to{' '}
              {home.pendingInvitation.challengeTitle}.
            </Text>
          </TouchableOpacity>
        ) : null}

        {/* Featured Challenge Card */}
        {challenge ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('ParticipantChallengeDetails', {
                challengeId: challenge.id,
              })
            }
            style={styles.card}
          >
            <View style={styles.metaRow}>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>{challenge.category}</Text>
              </View>
              <View style={styles.publishedBadge}>
                <Text style={styles.publishedText}>{challenge.status}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>{challenge.title}</Text>
            <Text style={styles.cardSub}>
              by {challenge.providerName} · Deadline {challenge.deadline}
            </Text>
            <View style={styles.challengeFooter}>
              <Text style={styles.rewardText}>{challenge.reward}</Text>
              <View style={styles.ctaPill}>
                <Text style={styles.ctaPillText}>View Details</Text>
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <EmptyState
            title="No Challenges Available"
            description="No open challenges are published right now. Check back soon or explore your teams."
            actionLabel="Browse Feed"
            onAction={() => navigation.navigate('Main', { screen: 'Feed' })}
          />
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
    paddingHorizontal: 30,
    paddingTop: 8,
    paddingBottom: 120,
    gap: 16,
  },
  topTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  workspaceTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
  },
  roleBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  roleBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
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
  completionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  completionLabel: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#000000',
  },
  completionPercent: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#7E5DF6',
  },
  progressTrack: {
    height: 8,
    borderRadius: 9999,
    backgroundColor: '#F2F4F8',
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 9999,
    backgroundColor: '#7E5DF6',
  },
  completionSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  ghostButton: {
    height: 42,
    borderRadius: 24,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  ghostButtonText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14.5,
    color: '#7E5DF6',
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
    shadowRadius: 10,
    elevation: 2,
  },
  kpiValue: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 24,
    color: '#7E5DF6',
  },
  kpiLabel: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#5A6270',
  },
  deadlineTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#7E5DF6',
  },
  cardSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  teamTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  teamChallenge: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#5A6270',
  },
  teamMembers: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#9CA3AF',
  },
  inviteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#7E5DF6',
    padding: 16,
    gap: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  inviteTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  publishedBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  publishedText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#16A34A',
  },
  challengeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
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
