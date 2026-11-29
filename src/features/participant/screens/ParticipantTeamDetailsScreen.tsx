import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantTeamsQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

type TeamDetailsRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantTeamDetails'
>;

export const ParticipantTeamDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<TeamDetailsRouteProp>();
  const teamId = route.params?.teamId ?? 'team-1';
  const { data: teams = [] } = useParticipantTeamsQuery();
  const team = teams.find((t) => t.id === teamId) ?? teams[0];

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Team Details"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.teamName}>{team?.name ?? 'Atlas Builders'}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>
                {team?.role ?? 'Team Lead'}
              </Text>
            </View>
          </View>
          <Text style={styles.challengeText}>
            {team?.challengeTitle ?? 'Challenge: Smart Urban Mobility Optimizer'}
          </Text>
          <Text style={styles.membersSummary}>
            {team?.membersSummary ?? '4 Members · Submission Draft Ready'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Team Members ({team?.members.length ?? 4}/4)
          </Text>
          {(team?.members ?? []).map((member) => (
            <View key={member.id} style={styles.memberRow}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.subTitle}>Submission Status</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {team?.submissionStatus ?? 'Submitted'}
            </Text>
          </View>
          <Text style={styles.activityText}>
            {team?.lastActivity ??
              'Last activity: Mehdi uploaded architecture_v2.pdf 1h ago.'}
          </Text>
        </View>

        <Button
          title="Invite Eligible Members"
          onPress={() =>
            navigation.navigate('ParticipantInviteMembers', { teamId })
          }
          fullWidth
          size="lg"
        />

        <Button
          title="Go to Solution Submission"
          variant="outline"
          onPress={() =>
            navigation.navigate('ParticipantSubmitSolution', {
              challengeId: 'ch-1',
            })
          }
          fullWidth
          size="lg"
        />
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
    paddingBottom: 110,
    gap: 16,
  },
  card: {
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamName: {
    fontFamily: 'Cairo-Bold',
    fontSize: 18,
    color: '#000000',
  },
  roleBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  roleBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontSize: 12,
    color: '#7E5DF6',
  },
  challengeText: {
    fontFamily: 'Cairo-Medium',
    fontSize: 14,
    color: '#5A6270',
  },
  membersSummary: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#9CA3AF',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontSize: 17,
    color: '#000000',
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  memberName: {
    fontFamily: 'Cairo-SemiBold',
    fontSize: 14,
    color: '#000000',
  },
  memberRole: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#7E5DF6',
  },
  subTitle: {
    fontFamily: 'Cairo-Bold',
    fontSize: 16,
    color: '#000000',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusText: {
    fontFamily: 'Changa-SemiBold',
    fontSize: 12,
    color: '#7E5DF6',
  },
  activityText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
});
