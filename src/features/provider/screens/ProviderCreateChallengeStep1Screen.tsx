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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { z } from 'zod';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateProviderDraft } from '@/store/slices/challengesSlice';

const step1Schema = z.object({
  title: z.string().trim().min(3, 'Challenge title is required'),
  category: z.string().trim().min(2, 'Domain / category is required'),
  description: z.string().trim().min(10, 'Please add a short description'),
  eligibility: z.string().trim().min(2, 'Team eligibility is required'),
});

export const ProviderCreateChallengeStep1Screen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.challenges.providerDraft);

  const [title, setTitle] = useState(draft.title || 'Water Leak Telemetry Sensor');
  const [category, setCategory] = useState(draft.category || 'IoT & Smart Cities');
  const [description, setDescription] = useState(
    draft.description ||
      'Build an embedded sensor pipeline detecting municipal pipe pressure anomalies within 5 seconds.'
  );
  const [eligibility, setEligibility] = useState(
    draft.eligibility || 'Solo or Teams up to 4'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedMsg, setSavedMsg] = useState('Draft autosaved just now');

  const persistDraft = () => {
    dispatch(
      updateProviderDraft({ title, category, description, eligibility })
    );
  };

  const handleSaveDraft = () => {
    persistDraft();
    setSavedMsg('Draft saved to workspace');
  };

  const handleNext = () => {
    const parsed = step1Schema.safeParse({
      title,
      category,
      description,
      eligibility,
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          nextErrors[String(issue.path[0])] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    persistDraft();
    navigation.navigate('ProviderCreateStep2');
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
            <Text style={styles.stepLabel}>Step 1 of 4 · Core Details</Text>
            <PaginationDots total={4} activeIndex={0} />
          </View>

          <TextField
            label="Challenge Title"
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Water Leak Telemetry Sensor"
            error={errors.title}
          />

          <TextField
            label="Domain / Category"
            value={category}
            onChangeText={setCategory}
            placeholder="e.g., AI & Robotics, IoT, FinTech"
            error={errors.category}
          />

          <TextField
            label="Challenge Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the problem statement and goal..."
            tall
            multiline
            error={errors.description}
          />

          <TextField
            label="Team Eligibility & Max Size"
            value={eligibility}
            onChangeText={setEligibility}
            placeholder="e.g., Solo or Teams up to 4"
            error={errors.eligibility}
          />

          <Text style={styles.autosaveText}>{savedMsg}</Text>

          <View style={styles.footerButtons}>
            <Button
              title="Save Draft"
              variant="outline"
              onPress={handleSaveDraft}
              style={styles.halfBtn}
            />
            <Button
              title="Next: Scope & Files"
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
  autosaveText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 12.5,
    color: '#16A34A',
    marginTop: 2,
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
