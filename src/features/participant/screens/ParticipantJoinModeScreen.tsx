import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CheckCircle2,
  ChevronRight,
  Plus,
  User,
  Users,
} from 'lucide-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantChallengesQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import { updateParticipantDraft } from '@/store/slices/challengesSlice';

type JoinModeRouteProp = RouteProp<RootStackParamList, 'ParticipantJoinMode'>;

export const ParticipantJoinModeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<JoinModeRouteProp>();
  const dispatch = useAppDispatch();
  const challengeId = route.params?.challengeId ?? 'ch-1';
  const { data: challenges = [] } = useParticipantChallengesQuery();
  const challenge =
    challenges.find((c) => c.id === challengeId) ?? challenges[0];

  const [mode, setMode] = useState<'solo' | 'team'>('team');

  const handleContinue = () => {
    dispatch(updateParticipantDraft({ challengeId, joinMode: mode }));
    navigation.navigate('ParticipantJoinConfirmation', { challengeId, mode });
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
        <View style={styles.summaryCard}>
          <View style={styles.badgesRow}>
            <View style={styles.catBadge}>
              <Text style={styles.catBadgeText}>
                {challenge?.category ?? 'AI & Data'}
              </Text>
            </View>
            <View style={styles.teamRangeBadge}>
              <Text style={styles.teamRangeText}>
                {challenge?.teamRange ?? 'Teams 1–4 Members'}
              </Text>
            </View>
          </View>
          <Text style={styles.summaryTitle}>
            {challenge?.title ?? 'Smart Urban Mobility Optimizer'}
          </Text>
          <Text style={styles.summarySub}>
            by {challenge?.providerName ?? 'TechVision Solutions'} · Deadline{' '}
            {challenge?.deadline ?? 'Dec 18, 2026'}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Choose Participation Mode</Text>

        {/* Option - Join Solo */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setMode('solo')}
          style={[
            styles.optionCard,
            mode === 'solo' ? styles.optionActive : styles.optionIdle,
          ]}
        >
          <View style={styles.optionIconWrap}>
            <User size={20} color={mode === 'solo' ? '#7E5DF6' : '#6B7280'} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.optionTitle}>Join Solo</Text>
            <Text style={styles.optionDesc}>
              Participate alone and submit an individual solution.
            </Text>
          </View>
          {mode === 'solo' ? (
            <CheckCircle2 size={20} color="#7E5DF6" />
          ) : (
            <View style={styles.radioEmpty} />
          )}
        </TouchableOpacity>

        {/* Option - Join with a Team */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setMode('team')}
          style={[
            styles.teamOptionCard,
            mode === 'team' ? styles.optionActive : styles.optionIdle,
          ]}
        >
          <View style={styles.teamOptionTop}>
            <View style={styles.teamIconWrap}>
              <Users size={20} color="#7E5DF6" />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.optionTitle}>Join with a Team</Text>
              <Text style={styles.optionDesc}>
                Collaborate with teammates (1–4 members) and submit together.
              </Text>
            </View>
            {mode === 'team' ? (
              <CheckCircle2 size={20} color="#7E5DF6" />
            ) : (
              <View style={styles.radioEmpty} />
            )}
          </View>

          <View style={styles.existingTeamRow}>
            <Text style={styles.existingLabel}>Existing Teams</Text>
            <Text style={styles.existingValue}>No eligible team yet</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantCreateTeam')}
            style={styles.createTeamBox}
          >
            <View style={styles.plusCircle}>
              <Plus size={16} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.createTeamTitle}>Create New Team</Text>
              <Text style={styles.createTeamSub}>
                Don’t have a team? Go to Teams → Create Team
              </Text>
            </View>
            <ChevronRight size={16} color="#7E5DF6" />
          </TouchableOpacity>
        </TouchableOpacity>

        <Button
          title="Continue to Confirmation"
          onPress={handleContinue}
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
    gap: 12,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 5,
  },
  badgesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    backgroundColor: '#F4F0FF',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  catBadgeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#5E38F4',
  },
  teamRangeBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  teamRangeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#059669',
  },
  summaryTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#111827',
  },
  summarySub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#6B7280',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
    color: '#111827',
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  teamOptionCard: {
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  optionActive: {
    backgroundColor: '#FAF8FF',
    borderWidth: 1.5,
    borderColor: '#7E5DF6',
  },
  optionIdle: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  optionIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F4F0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamOptionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#111827',
  },
  optionDesc: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
  radioEmpty: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#9CA3AF',
    backgroundColor: '#FFFFFF',
  },
  existingTeamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAECEF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  existingLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#111827',
  },
  existingValue: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
  createTeamBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F4F0FF',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#7E5DF6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  plusCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createTeamTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#5E38F4',
  },
  createTeamSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11,
    color: '#374151',
  },
});
