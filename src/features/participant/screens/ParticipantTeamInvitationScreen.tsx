import React from 'react';
import {
  Alert,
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
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useParticipantInvitationsQuery,
  useRespondInvitationMutation,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantTeamInvitationScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: invitations = [], isLoading } = useParticipantInvitationsQuery();
  const respondMutation = useRespondInvitationMutation();
  const invitation = invitations[0];

  const handleAccept = () => {
    if (!invitation) return;
    respondMutation.mutate(
      { teamId: invitation.id, accept: true },
      {
        onSuccess: () => {
          Alert.alert(
            'Invitation Accepted',
            `You joined ${invitation.teamName}!`,
            [{ text: 'OK', onPress: () => navigation.goBack() }]
          );
        },
        onError: (err) => {
          Alert.alert('Error', err instanceof Error ? err.message : 'Unable to accept invitation.');
        },
      }
    );
  };

  const handleDecline = () => {
    if (!invitation) return;
    respondMutation.mutate(
      { teamId: invitation.id, accept: false },
      {
        onSuccess: () => {
          Alert.alert('Declined', 'Invitation declined.', [
            { text: 'OK', onPress: () => navigation.goBack() },
          ]);
        },
        onError: (err) => {
          Alert.alert('Error', err instanceof Error ? err.message : 'Unable to decline invitation.');
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Team Invitation"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={styles.card}>
            <Text style={styles.bodyText}>Loading invitations...</Text>
          </View>
        ) : !invitation ? (
          <View style={styles.card}>
            <Text style={styles.heading}>No Pending Invitations</Text>
            <Text style={styles.bodyText}>
              You have no pending team invitations right now.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.heading}>{"You're Invited to Join a Team"}</Text>
              <Text style={styles.bodyText}>
                {invitation.inviterName} invited you to{' '}
                {invitation.teamName} for {invitation.challengeTitle}.
              </Text>
            </View>

            <View style={styles.teamCard}>
              <View style={styles.topRow}>
                <Text style={styles.teamName}>{invitation.teamName}</Text>
                <View style={styles.spotsBadge}>
                  <Text style={styles.spotsText}>
                    {invitation.spotsLabel}
                  </Text>
                </View>
              </View>
              <Text style={styles.challengeLine}>
                Challenge: {invitation.challengeTitle}
              </Text>
              <Text style={styles.membersLine}>
                {invitation.membersSummary}
              </Text>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleDecline}
                disabled={respondMutation.isPending}
                style={styles.declineBtn}
              >
                <Text style={styles.declineText}>Decline</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleAccept}
                disabled={respondMutation.isPending}
                style={styles.acceptBtn}
              >
                <Text style={styles.acceptText}>Accept Invitation</Text>
              </TouchableOpacity>
            </View>
          </>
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
    paddingBottom: 110,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 20,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#000000',
  },
  bodyText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
  },
  teamCard: {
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
  spotsBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  spotsText: {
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
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  declineBtn: {
    flex: 1,
    height: 55,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF0500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 16,
    color: '#FF0500',
  },
  acceptBtn: {
    flex: 1.5,
    height: 55,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 17,
    color: '#FFFFFF',
  },
});
