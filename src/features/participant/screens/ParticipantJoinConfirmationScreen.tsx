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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useJoinParticipantChallengeMutation,
  useParticipantChallengesQuery,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

type ConfirmRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantJoinConfirmation'
>;

export const ParticipantJoinConfirmationScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<ConfirmRouteProp>();
  const challengeId = route.params?.challengeId ?? 'ch-1';
  const mode = route.params?.mode ?? 'team';

  const { data: challenges = [] } = useParticipantChallengesQuery();
  const challenge =
    challenges.find((c) => c.id === challengeId) ?? challenges[0];
  const joinMutation = useJoinParticipantChallengeMutation();

  const handleConfirm = async () => {
    await joinMutation.mutateAsync({ challengeId, mode });
    Alert.alert(
      'Joined Challenge',
      'You are now registered! You can form a team or submit your solution.',
      [
        {
          text: 'View My Participations',
          onPress: () => navigation.navigate('ParticipantMyParticipations'),
        },
      ]
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Join Challenge"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.titleText}>
            {challenge?.title ?? 'Smart Urban Mobility Optimizer'}
          </Text>
          <Text style={styles.bodyText}>
            {challenge?.providerName ?? 'TechVision Solutions'} · Deadline{' '}
            {challenge?.deadline ?? 'Dec 18, 2026'}
          </Text>
          <Text style={styles.bodyText}>
            By joining, you agree to submit original work and follow the challenge NDA.
          </Text>
        </View>

        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Confirm Participation?</Text>
          <Text style={styles.modalBody}>
            You are joining as Solution Seeker ({mode === 'solo' ? 'Solo' : 'Team'}). You can create or join a team of up to 4 members right after.
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.goBack()}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleConfirm}
              style={styles.confirmBtn}
            >
              <Text style={styles.confirmText}>Yes, Join Challenge</Text>
            </TouchableOpacity>
          </View>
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
    padding: 18,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  titleText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 19,
    color: '#000000',
  },
  bodyText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 22,
    paddingVertical: 24,
    alignItems: 'center',
    gap: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.04,
    shadowRadius: 13,
    elevation: 3,
  },
  modalTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
    textAlign: 'center',
  },
  modalBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
    textAlign: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E8EFF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#000000',
  },
  confirmBtn: {
    flex: 1.4,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#FFFFFF',
  },
});
