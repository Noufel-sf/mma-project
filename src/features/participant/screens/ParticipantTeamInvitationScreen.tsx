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
import { FALLBACK_INVITATION } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantTeamInvitationScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleAccept = () => {
    Alert.alert(
      'Invitation Accepted',
      `You joined ${FALLBACK_INVITATION.teamName}!`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const handleDecline = () => {
    Alert.alert('Declined', 'Invitation declined.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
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
        <View style={styles.card}>
          <Text style={styles.heading}>{"You're Invited to Join a Team"}</Text>
          <Text style={styles.bodyText}>
            {FALLBACK_INVITATION.inviterName} (Team Lead) invited you to{' '}
            {FALLBACK_INVITATION.teamName} for {FALLBACK_INVITATION.challengeTitle}.
          </Text>
        </View>

        <View style={styles.teamCard}>
          <View style={styles.topRow}>
            <Text style={styles.teamName}>{FALLBACK_INVITATION.teamName}</Text>
            <View style={styles.spotsBadge}>
              <Text style={styles.spotsText}>
                {FALLBACK_INVITATION.spotsLabel}
              </Text>
            </View>
          </View>
          <Text style={styles.challengeLine}>
            Challenge: {FALLBACK_INVITATION.challengeTitle}
          </Text>
          <Text style={styles.membersLine}>
            {FALLBACK_INVITATION.membersSummary}
          </Text>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleDecline}
            style={styles.declineBtn}
          >
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleAccept}
            style={styles.acceptBtn}
          >
            <Text style={styles.acceptText}>Accept Invitation</Text>
          </TouchableOpacity>
        </View>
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
    fontSize: 12,
    color: '#7E5DF6',
  },
  challengeLine: {
    fontFamily: 'Cairo-Medium',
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
    fontSize: 17,
    color: '#FFFFFF',
  },
});
