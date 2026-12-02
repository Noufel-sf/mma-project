import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useCreateProviderChallengeMutation } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedProviderChallengeId } from '@/store/slices/challengesSlice';

export const ProviderCreateChallengeStep4Screen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.challenges.providerDraft);
  const createMutation = useCreateProviderChallengeMutation();

  const handlePreviewAndSubmit = async () => {
    const created = await createMutation.mutateAsync({
      title: draft.title || 'Water Leak Telemetry Sensor',
      category: draft.category || 'IoT & Smart Cities',
      description:
        draft.description ||
        'Build an embedded sensor pipeline detecting municipal pipe pressure anomalies within 5 seconds.',
      eligibility: draft.eligibility || 'Solo or Teams up to 4',
      requirements:
        draft.requirements ||
        'Submit source repository, firmware diagram, and latency benchmark.',
      startDate: draft.startDate || 'Dec 01, 2026',
      endDate: draft.endDate || 'Jan 15, 2027',
      firstPrize: draft.firstPrize || '150,000 DZD + 2 Internships',
      secondPrize: draft.secondPrize || '60,000 DZD',
      certificatesEnabled: draft.certificatesEnabled,
      fastTrackInterview: draft.fastTrackInterview,
      isDraft: false,
    });
    dispatch(setSelectedProviderChallengeId(created.id));
    navigation.navigate('ProviderChallengePreview', { challengeId: created.id });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Create Challenge" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stepRow}>
          <Text style={styles.stepLabel}>Step 4 of 4 · Review & Submit</Text>
          <PaginationDots total={4} activeIndex={3} />
        </View>

        {/* Challenge Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Challenge Summary</Text>
          <Text style={styles.summaryTitle}>
            {draft.title || 'Water Leak Telemetry Sensor'}
          </Text>
          <Text style={styles.summaryLine}>
            Category: {draft.category || 'IoT & Smart Cities'}
          </Text>
          <Text style={styles.summaryLine}>
            Timeline: {draft.startDate} – {draft.endDate}
          </Text>
          <Text style={styles.summaryLine}>
            1st Prize: {draft.firstPrize}
          </Text>
          <Text style={styles.summaryLine}>
            Eligibility: {draft.eligibility}
          </Text>
        </View>

        {/* Pre-Submission Validation Checklist */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Pre-Submission Validation</Text>
          {[
            'Core challenge details & eligibility verified',
            'Deliverables & timeline configured',
            'Rewards & certificates configured',
          ].map((item) => (
            <View key={item} style={styles.checkRow}>
              <CheckCircle2 size={16} color="#16A34A" />
              <Text style={styles.checkText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Submission Note</Text>
          <Text style={styles.noteBody}>
            Next, inspect the live solver preview and settle the 15,000 DZD publication fee to enter the Admin Moderation Queue.
          </Text>
        </View>

        <View style={styles.footerButtons}>
          <Button
            title="Back"
            variant="outline"
            onPress={() => navigation.goBack()}
            style={styles.halfBtn}
          />
          <Button
            title="Preview & Submit"
            onPress={handlePreviewAndSubmit}
            loading={createMutation.isPending}
            style={styles.halfBtn}
          />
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
    paddingBottom: 100,
    gap: 14,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  stepLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#7E5DF6',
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
    shadowRadius: 18,
    elevation: 2,
  },
  cardHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  summaryTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#7E5DF6',
  },
  summaryLine: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13.5,
    color: '#374151',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13.5,
    color: '#111827',
  },
  noteCard: {
    backgroundColor: '#F5F3FE',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 16,
    gap: 4,
  },
  noteTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#7E5DF6',
  },
  noteBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#374151',
  },
  footerButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  halfBtn: {
    flex: 1,
  },
});
