import React from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantSubmissionsQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

type EvalResultRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantEvaluationResult'
>;

export const ParticipantEvaluationResultScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EvalResultRouteProp>();
  const submissionId = route.params?.submissionId ?? 'psub-2';
  const { data: submissions = [] } = useParticipantSubmissionsQuery();
  const submission =
    submissions.find((s) => s.id === submissionId) ??
    submissions.find((s) => s.status === 'Winner') ??
    submissions[0];

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          'We won 1st Place (94 / 100) on Patient Triage Voice Assistant at Point 43!',
      });
    } catch {
      Alert.alert('Share', 'Achievement link copied.');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Evaluation Result"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.winnerCard}>
          <View style={styles.winnerBadge}>
            <Text style={styles.winnerBadgeText}>Winner</Text>
          </View>
          <Text style={styles.scoreTitle}>
            {submission?.score ?? 94} / 100 · 1st Place Winner!
          </Text>
          <Text style={styles.winnerMeta}>
            {submission?.challengeName ??
              'Patient Triage Voice Assistant · MedLink DZ'}
          </Text>
          <Text style={styles.winnerMeta}>
            {submission?.awardText ?? 'Award: 180,000 DZD + Verified Certificate'}
          </Text>
        </View>

        <View style={styles.feedbackCard}>
          <Text style={styles.feedbackTitle}>Judge Feedback</Text>
          <Text style={styles.feedbackBody}>
            {submission?.judgeFeedback ??
              '“Exceptional bilingual Arabic/French voice recognition accuracy under hospital noise conditions. Clean architecture.” — Jury Chair, MedLink'}
          </Text>
        </View>

        <Button
          title="View & Download Certificate"
          onPress={() => navigation.navigate('ParticipantCertificates')}
          fullWidth
          size="lg"
        />

        <Button
          title="Share Achievement"
          variant="outline"
          onPress={handleShare}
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
  winnerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#7E5DF6',
    padding: 20,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  winnerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#7E5DF6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  winnerBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#FFFFFF',
  },
  scoreTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 24,
    color: '#7E5DF6',
  },
  winnerMeta: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#000000',
  },
  feedbackCard: {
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
  feedbackTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  feedbackBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
  },
});
