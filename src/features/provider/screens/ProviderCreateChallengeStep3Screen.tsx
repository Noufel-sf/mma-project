import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateProviderDraft } from '@/store/slices/challengesSlice';

export const ProviderCreateChallengeStep3Screen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.challenges.providerDraft);

  const [firstPrize, setFirstPrize] = useState(
    draft.firstPrize || '150,000 DZD + 2 Internships'
  );
  const [secondPrize, setSecondPrize] = useState(
    draft.secondPrize || '60,000 DZD + Mentorship'
  );
  const [certificatesEnabled, setCertificatesEnabled] = useState(
    draft.certificatesEnabled
  );
  const [fastTrackInterview, setFastTrackInterview] = useState(
    draft.fastTrackInterview
  );

  const handleNext = () => {
    dispatch(
      updateProviderDraft({
        firstPrize,
        secondPrize,
        certificatesEnabled,
        fastTrackInterview,
      })
    );
    navigation.navigate('ProviderCreateStep4');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Create Challenge" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.stepRow}>
            <Text style={styles.stepLabel}>Step 3 of 4 · Rewards & Perks</Text>
            <PaginationDots total={4} activeIndex={2} />
          </View>

          <TextField
            label="1st Place Grand Prize"
            value={firstPrize}
            onChangeText={setFirstPrize}
            placeholder="e.g., 150,000 DZD + 2 Internships"
          />

          <TextField
            label="2nd Place / Runner-Up Reward"
            value={secondPrize}
            onChangeText={setSecondPrize}
            placeholder="e.g., 60,000 DZD + Mentorship"
          />

          <View style={styles.card}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Verified Participant Certificates</Text>
              <Switch
                value={certificatesEnabled}
                onValueChange={setCertificatesEnabled}
                trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Fast-Track Winner Interview</Text>
              <Switch
                value={fastTrackInterview}
                onValueChange={setFastTrackInterview}
                trackColor={{ false: '#E5E7EB', true: '#7E5DF6' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          <View style={styles.feeCard}>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Standard Publishing Fee</Text>
              <Text style={styles.feeAmount}>15,000 DZD</Text>
            </View>
            <Text style={styles.feeNote}>
              Includes admin moderation, team matching, and certificate generation.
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
              title="Next: Review"
              onPress={handleNext}
              style={styles.halfBtn}
            />
          </View>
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
    paddingHorizontal: 18,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 18,
    elevation: 2,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  toggleLabel: {
    flex: 1,
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
    paddingRight: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  feeCard: {
    backgroundColor: '#F5F3FE',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 16,
    gap: 4,
  },
  feeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  feeLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#111827',
  },
  feeAmount: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#7E5DF6',
  },
  feeNote: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12.5,
    color: '#5A6270',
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
