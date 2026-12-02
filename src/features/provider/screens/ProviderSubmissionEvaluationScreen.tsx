import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  useEvaluateSubmissionMutation,
  useProviderSubmissionsQuery,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type EvalRouteProp = RouteProp<
  RootStackParamList,
  'ProviderSubmissionEvaluation'
>;

export const ProviderSubmissionEvaluationScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EvalRouteProp>();
  const selectedSubId = useAppSelector((s) => s.challenges.selectedSubmissionId);
  const selectedChallengeId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const submissionId = route.params?.submissionId ?? selectedSubId;

  const { data: submissions = [] } =
    useProviderSubmissionsQuery(selectedChallengeId);
  const submission =
    submissions.find((s) => s.id === submissionId) ?? submissions[0];

  const evaluateMutation = useEvaluateSubmissionMutation();
  const [feedback, setFeedback] = useState(
    submission?.feedback ??
      'Strong benchmark gains (-24% wait time). Clean API docs.'
  );

  const techScore = submission?.rubric.technicalScore ?? 38;
  const archScore = submission?.rubric.architectureScore ?? 28;
  const impactScore = submission?.rubric.impactScore ?? 28;
  const totalScore = techScore + archScore + impactScore;

  const handleSubmitScore = async () => {
    await evaluateMutation.mutateAsync({
      submissionId,
      payload: {
        technicalScore: techScore,
        architectureScore: archScore,
        impactScore: impactScore,
        feedback,
      },
    });
    Alert.alert('Score Saved', `Evaluation (${totalScore} / 100) recorded.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Evaluate Submission" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.teamTitle}>
              {submission?.teamName ?? 'Team Atlas Builders'} ·{' '}
              {submission?.projectTitle ?? 'Predictive Bus Mesh'}
            </Text>
            <Text style={styles.attachmentsText}>
              {submission?.attachmentsLabel ??
                'Attachments: github_archive.zip (14 MB) · pitch_deck.pdf (3.2 MB)'}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.rubricTitle}>
              Evaluation Rubric (Total: {totalScore} / 100)
            </Text>

            <View style={styles.rubricRow}>
              <Text style={styles.rubricLabel}>
                Technical Accuracy & Latency
              </Text>
              <Text style={styles.rubricScore}>
                {techScore} / {submission?.rubric.technicalMax ?? 40}
              </Text>
            </View>

            <View style={styles.rubricRow}>
              <Text style={styles.rubricLabel}>
                Architecture & Code Quality
              </Text>
              <Text style={styles.rubricScore}>
                {archScore} / {submission?.rubric.architectureMax ?? 30}
              </Text>
            </View>

            <View style={styles.rubricRow}>
              <Text style={styles.rubricLabel}>
                Business Impact & Presentation
              </Text>
              <Text style={styles.rubricScore}>
                {impactScore} / {submission?.rubric.impactMax ?? 30}
              </Text>
            </View>
          </View>

          <TextField
            value={feedback}
            onChangeText={setFeedback}
            placeholder="Write evaluation feedback..."
            multiline
          />

          <Button
            title="Submit Score & Feedback"
            onPress={handleSubmitScore}
            loading={evaluateMutation.isPending}
            fullWidth
            size="lg"
          />

          <Button
            title="Compare with Top 3 Solutions"
            variant="outline"
            onPress={() =>
              navigation.navigate('ProviderWinnerSelection', {
                challengeId: selectedChallengeId,
              })
            }
            fullWidth
            size="lg"
          />
        </ScrollView>
      </KeyboardAvoidingView>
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
  teamTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  attachmentsText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#7E5DF6',
  },
  rubricTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  rubricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  rubricLabel: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#000000',
  },
  rubricScore: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#7E5DF6',
  },
});
