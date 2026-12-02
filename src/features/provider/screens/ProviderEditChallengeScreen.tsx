import React, { useState } from 'react';
import {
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
  useProviderChallengeDetailQuery,
  useUpdateProviderChallengeMutation,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type EditRouteProp = RouteProp<RootStackParamList, 'ProviderEditChallenge'>;

export const ProviderEditChallengeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EditRouteProp>();
  const selectedId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedId;

  const { data: challenge } = useProviderChallengeDetailQuery(challengeId);
  const updateMutation = useUpdateProviderChallengeMutation();

  const [title, setTitle] = useState(
    challenge?.title ?? 'Water Leak Telemetry Sensor'
  );
  const [requirements, setRequirements] = useState(
    challenge?.requirements ??
      'Provide firmware architecture + cloud alerting webhook + latency evaluation benchmark.'
  );
  const [maxTeamSize, setMaxTeamSize] = useState(
    String(challenge?.maxTeamSize ?? 4)
  );
  const [totalBudget, setTotalBudget] = useState(
    challenge?.totalBudget ?? '210,000 DZD'
  );

  const handleSaveAndPreview = async () => {
    await updateMutation.mutateAsync({
      id: challengeId,
      payload: {
        title,
        requirements,
        maxTeamSize: Number(maxTeamSize) || 4,
        totalBudget,
      },
    });
    navigation.navigate('ProviderChallengePreview', { challengeId });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Edit Challenge" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.headerRow}>
            <Text style={styles.editingText}>
              Editing Draft {challenge?.code ?? '#CH-204'}
            </Text>
            <View style={styles.draftBadge}>
              <Text style={styles.draftBadgeText}>
                {challenge?.status ?? 'Draft'}
              </Text>
            </View>
          </View>

          <TextField
            label="Challenge Title"
            value={title}
            onChangeText={setTitle}
          />

          <TextField
            label="Requirements & Deliverables"
            value={requirements}
            onChangeText={setRequirements}
            tall
            multiline
          />

          <TextField
            label="Max Team Size"
            value={maxTeamSize}
            onChangeText={setMaxTeamSize}
            keyboardType="numeric"
          />

          <TextField
            label="Total Reward Budget"
            value={totalBudget}
            onChangeText={setTotalBudget}
          />

          <View style={styles.footerButtons}>
            <Button
              title="Discard"
              variant="outline"
              onPress={() => navigation.goBack()}
              style={styles.halfBtn}
            />
            <Button
              title="Save & Preview"
              onPress={handleSaveAndPreview}
              loading={updateMutation.isPending}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  editingText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  draftBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  draftBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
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
