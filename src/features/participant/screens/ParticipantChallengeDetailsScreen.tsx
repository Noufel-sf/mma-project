import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantChallengesQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import { updateParticipantDraft } from '@/store/slices/challengesSlice';

type DetailsRouteProp = RouteProp<RootStackParamList, 'ParticipantChallengeDetails'>;

export const ParticipantChallengeDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<DetailsRouteProp>();
  const dispatch = useAppDispatch();
  const { data: challenges = [] } = useParticipantChallengesQuery();
  const challengeId = route.params?.challengeId ?? 'ch-1';
  const challenge =
    challenges.find((c) => c.id === challengeId) ?? challenges[0];

  const handleJoin = () => {
    dispatch(updateParticipantDraft({ challengeId }));
    navigation.navigate('ParticipantJoinMode', { challengeId });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Challenge Details"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.badgeRow}>
            <View style={styles.catBadge}>
              <Text style={styles.catText}>{challenge?.category ?? 'AI & Data'}</Text>
            </View>
            <View style={styles.pubBadge}>
              <Text style={styles.pubText}>{challenge?.status ?? 'Published'}</Text>
            </View>
          </View>
          <Text style={styles.titleText}>
            {challenge?.title ?? 'Smart Urban Mobility Optimizer'}
          </Text>
          <Text style={styles.hostedText}>
            Hosted by {challenge?.providerName ?? 'TechVision Solutions'} ·{' '}
            {challenge?.teamRange ?? 'Teams of 1–4 members'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Problem Statement</Text>
          <Text style={styles.bodyText}>
            {challenge?.problemStatement ??
              'Design an algorithmic routing engine that predicts urban bus congestion in Algiers and reduces commuter wait times by 20%.'}
          </Text>
          <Text style={styles.subHeading}>Requirements & Deliverables</Text>
          {(challenge?.deliverables ?? [
            'Source code repository + API documentation',
            'Evaluation notebook with benchmark metrics',
            '5-slide architecture deck (PDF)',
          ]).map((line) => (
            <Text key={line} style={styles.bodyText}>
              • {line}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Submission Deadline</Text>
            <Text style={styles.metaValue}>
              {challenge?.deadline ?? 'Dec 18, 2026 · 23:59'}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Grand Prize</Text>
            <Text style={styles.metaValue}>
              {challenge?.reward ?? '250,000 DZD + Paid Internship'}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Brief & Dataset</Text>
            <Text style={styles.metaValue}>
              {challenge?.briefFile ?? 'mobility_brief_v2.pdf (4.2 MB)'}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Participation Rules</Text>
            <Text style={styles.metaValue}>
              {challenge?.rules ?? 'Open to verified Seekers · Max 4/team'}
            </Text>
          </View>
        </View>

        <Button title="Join Challenge" onPress={handleJoin} fullWidth size="lg" />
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  catBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  catText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  pubBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pubText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#16A34A',
  },
  titleText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#000000',
  },
  hostedText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#5A6270',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  subHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
    marginTop: 4,
  },
  bodyText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 2,
  },
  metaLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#000000',
  },
  metaValue: {
    flex: 1,
    textAlign: 'right',
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#7E5DF6',
  },
});
