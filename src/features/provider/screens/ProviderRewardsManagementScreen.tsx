import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useUpdateRewardsMutation } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type RewardsRouteProp = RouteProp<
  RootStackParamList,
  'ProviderRewardsManagement'
>;

export const ProviderRewardsManagementScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RewardsRouteProp>();
  const selectedChallengeId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedChallengeId;

  const updateRewardsMutation = useUpdateRewardsMutation();
  const [autoGenerateCertificates, setAutoGenerateCertificates] =
    useState(true);
  const [internshipSlots, setInternshipSlots] = useState(1);

  const handleSave = async () => {
    await updateRewardsMutation.mutateAsync({
      challengeId,
      payload: {
        firstPrize: '250,000 DZD + Paid 3-Month Engineering Internship',
        secondPrize: '100,000 DZD + Mentorship Track',
        autoGenerateCertificates,
        internshipSlots,
      },
    });
    Alert.alert('Saved', 'Rewards configuration updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Rewards Management" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Prizes, Certificates & Internships</Text>

        <View style={styles.card}>
          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>1st Place Prize</Text>
            <Text style={styles.itemDesc}>
              250,000 DZD + Paid 3-Month Engineering Internship ({internshipSlots}{' '}
              Slot{internshipSlots > 1 ? 's' : ''})
            </Text>
          </View>

          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>2nd Place Prize</Text>
            <Text style={styles.itemDesc}>
              100,000 DZD + Mentorship Track
            </Text>
          </View>

          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>Verified Certificates</Text>
            <Text style={styles.itemDesc}>
              Issued automatically to all scored finalists (70%+)
            </Text>
          </View>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>
              Auto-Generate PDF Certificates
            </Text>
            <Switch
              value={autoGenerateCertificates}
              onValueChange={setAutoGenerateCertificates}
              trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Button
          title="Save Rewards Configuration"
          onPress={handleSave}
          loading={updateRewardsMutation.isPending}
          fullWidth
          size="lg"
        />

        <Button
          title="+ Add Internship Slot"
          variant="outline"
          onPress={() => setInternshipSlots((c) => c + 1)}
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
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  itemBlock: {
    gap: 2,
  },
  itemTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#7E5DF6',
  },
  itemDesc: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  toggleLabel: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
    paddingRight: 10,
  },
});
