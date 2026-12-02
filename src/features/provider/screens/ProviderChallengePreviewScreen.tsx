import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useProviderChallengeDetailQuery } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type PreviewRouteProp = RouteProp<RootStackParamList, 'ProviderChallengePreview'>;

export const ProviderChallengePreviewScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<PreviewRouteProp>();
  const selectedId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const draft = useAppSelector((s) => s.challenges.providerDraft);
  const challengeId = route.params?.challengeId ?? selectedId;

  const { data: challenge } = useProviderChallengeDetailQuery(challengeId);

  const title = challenge?.title || draft.title || 'Water Leak Telemetry Sensor';
  const description =
    challenge?.description ||
    draft.description ||
    'Build an embedded sensor pipeline detecting municipal pipe pressure anomalies within 5 seconds.';
  const timeline = `${challenge?.startDate ?? draft.startDate} – ${
    challenge?.endDate ?? draft.endDate
  }`;
  const reward = challenge?.firstPrize ?? draft.firstPrize;
  const eligibility = challenge?.eligibility ?? draft.eligibility;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Challenge Preview" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.previewBanner}>
          <Text style={styles.previewBannerTag}>
            PREVIEW MODE · Not Yet Published
          </Text>
          <Text style={styles.previewBannerDesc}>
            Verify all challenge sections before paying the publishing fee and submitting for admin moderation.
          </Text>
        </View>

        <View style={styles.previewCard}>
          <View style={styles.pendingBadge}>
            <Text style={styles.pendingBadgeText}>Pending Review</Text>
          </View>
          <Text style={styles.challengeTitle}>{title}</Text>
          <Text style={styles.challengeDesc}>{description}</Text>

          <View style={styles.metaBlock}>
            <Text style={styles.metaLine}>Timeline: {timeline}</Text>
            <Text style={styles.metaLine}>Reward: {reward}</Text>
            <Text style={styles.metaLine}>Eligibility: {eligibility}</Text>
          </View>
        </View>

        <Button
          title="Submit & Proceed to Payment"
          onPress={() =>
            navigation.navigate('ProviderChallengePayment', { challengeId })
          }
          fullWidth
          size="lg"
        />

        <Button
          title="Back to Edit"
          variant="outline"
          onPress={() =>
            navigation.navigate('ProviderEditChallenge', { challengeId })
          }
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
  previewBanner: {
    backgroundColor: '#EBE5F7',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 14,
    gap: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  previewBannerTag: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  previewBannerDesc: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#000000',
  },
  previewCard: {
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
  pendingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(181,203,252,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pendingBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#000000',
  },
  challengeTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#000000',
  },
  challengeDesc: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
  },
  metaBlock: {
    gap: 4,
    marginTop: 4,
  },
  metaLine: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#000000',
  },
});
