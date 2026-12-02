import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useProviderChallengeDetailQuery,
  useUpdateChallengeSettingsMutation,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type ManageRouteProp = RouteProp<RootStackParamList, 'ProviderChallengeManagement'>;

export const ProviderChallengeManagementScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<ManageRouteProp>();
  const selectedId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedId;

  const { data: challenge } = useProviderChallengeDetailQuery(challengeId);
  const updateSettings = useUpdateChallengeSettingsMutation();

  const [acceptParticipants, setAcceptParticipants] = useState(
    challenge?.acceptParticipants ?? true
  );
  const [allowTeamFormation, setAllowTeamFormation] = useState(
    challenge?.allowTeamFormation ?? true
  );
  const [allowSubmissionEdits, setAllowSubmissionEdits] = useState(
    challenge?.allowSubmissionEdits ?? false
  );

  const handleToggle = (
    key: 'acceptParticipants' | 'allowTeamFormation' | 'allowSubmissionEdits',
    val: boolean
  ) => {
    const next = {
      acceptParticipants,
      allowTeamFormation,
      allowSubmissionEdits,
      [key]: val,
    };
    if (key === 'acceptParticipants') setAcceptParticipants(val);
    if (key === 'allowTeamFormation') setAllowTeamFormation(val);
    if (key === 'allowSubmissionEdits') setAllowSubmissionEdits(val);
    updateSettings.mutate({ id: challengeId, settings: next });
  };

  const handleCloseEarly = () => {
    Alert.alert(
      'Close Challenge Early',
      'Solvers will no longer be able to submit new solutions. Proceed?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Close Challenge',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Manage Challenge" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.titleText} numberOfLines={1}>
              {challenge?.title ?? 'Smart Urban Mobility Optimizer'}
            </Text>
            <View style={styles.publishedBadge}>
              <Text style={styles.publishedBadgeText}>
                {challenge?.status ?? 'Published'}
              </Text>
            </View>
          </View>
          <Text style={styles.metaText}>
            {challenge?.teamsCount ?? 34} Registered Teams ·{' '}
            {challenge?.submissionsCount ?? 19} Submissions ·{' '}
            {challenge?.closesLabel ?? 'Closes Dec 18'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Visibility & Participation Settings
          </Text>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Accept New Participants</Text>
            <Switch
              value={acceptParticipants}
              onValueChange={(v) => handleToggle('acceptParticipants', v)}
              trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Allow Team Formation</Text>
            <Switch
              value={allowTeamFormation}
              onValueChange={(v) => handleToggle('allowTeamFormation', v)}
              trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>
              Allow Submission Edits Before Deadline
            </Text>
            <Switch
              value={allowSubmissionEdits}
              onValueChange={(v) => handleToggle('allowSubmissionEdits', v)}
              trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Button
          title={`Review ${challenge?.submissionsCount ?? 19} Submissions`}
          onPress={() =>
            navigation.navigate('ProviderSubmissionsList', { challengeId })
          }
          fullWidth
          size="lg"
        />

        <Button
          title="Manage Rewards & Certificates"
          variant="outline"
          onPress={() =>
            navigation.navigate('ProviderRewardsManagement', { challengeId })
          }
          fullWidth
          size="lg"
        />

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleCloseEarly}
          style={styles.destructiveBtn}
        >
          <Text style={styles.destructiveText}>Close Challenge Early</Text>
        </TouchableOpacity>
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
    gap: 8,
  },
  titleText: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  publishedBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  publishedBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#16A34A',
  },
  metaText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13,
    color: '#5A6270',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  toggleLabel: {
    flex: 1,
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#000000',
    paddingRight: 10,
  },
  destructiveBtn: {
    height: 55,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF0500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  destructiveText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 16,
    color: '#FF0500',
  },
});
