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
import {
  useParticipantInvitationsQuery,
  useParticipantTeamsQuery,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantMyTeamsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: teams = [] } = useParticipantTeamsQuery();
  const { data: invitations = [] } = useParticipantInvitationsQuery();
  const pendingInvitation = invitations[0];

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="My Teams"
        showBack={navigation.canGoBack()}
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Button
          title="+ Create New Team"
          onPress={() => navigation.navigate('ParticipantCreateTeam')}
          fullWidth
          size="lg"
        />

        <Text style={styles.heading}>Your Teams ({teams.length})</Text>

        {teams.length === 0 ? (
          <EmptyState
            title="No Teams Yet"
            description="You haven't created or joined any challenge teams yet."
            actionLabel="Create a Team"
            onAction={() => navigation.navigate('ParticipantCreateTeam')}
          />
        ) : (
          teams.map((team) => (
            <TouchableOpacity
              key={team.id}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('ParticipantTeamDetails', { teamId: team.id })
              }
              style={styles.card}
            >
              <View style={styles.topRow}>
                <Text style={styles.teamName}>{team.name}</Text>
                <View style={styles.roleBadge}>
                  <Text style={styles.roleBadgeText}>{team.role}</Text>
                </View>
              </View>
              <Text style={styles.challengeLine}>{team.challengeTitle}</Text>
              <Text style={styles.membersLine}>{team.membersSummary}</Text>
            </TouchableOpacity>
          ))
        )}

        {pendingInvitation ? (
          <View style={styles.inviteCard}>
            <Text style={styles.inviteTitle}>
              Pending Invitation · {pendingInvitation.teamName}
            </Text>
            <Text style={styles.inviteBody}>
              {pendingInvitation.inviterName} invited you to join {pendingInvitation.challengeTitle}.
            </Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ParticipantTeamInvitation')}
              style={styles.ghostButton}
            >
              <Text style={styles.ghostButtonText}>Review Invitation</Text>
            </TouchableOpacity>
          </View>
        ) : null}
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
    fontSize: 18,
    color: '#000000',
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
    shadowRadius: 10,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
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
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  challengeLine: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#5A6270',
  },
  membersLine: {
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
    gap: 8,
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
  inviteBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  ghostButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  ghostButtonText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#7E5DF6',
  },
});
