import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UploadCloud } from 'lucide-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import { useSubmitSolutionMutation } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateParticipantDraft } from '@/store/slices/challengesSlice';

type SubmitRouteProp = RouteProp<RootStackParamList, 'ParticipantSubmitSolution'>;

export const ParticipantSubmitSolutionScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<SubmitRouteProp>();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.challenges.participantDraft);
  const challengeId = route.params?.challengeId ?? draft.challengeId;

  const [title, setTitle] = useState(draft.solutionTitle);
  const [repoUrl, setRepoUrl] = useState(draft.repoUrl);
  const [summary, setSummary] = useState(draft.summary);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submitMutation = useSubmitSolutionMutation();

  const handleSubmit = async (isDraft: boolean) => {
    setErrorMessage(null);
    if (!title.trim()) {
      setErrorMessage('Please enter a solution title.');
      return;
    }
    if (!summary.trim()) {
      setErrorMessage('Please enter a technical summary.');
      return;
    }

    dispatch(
      updateParticipantDraft({
        challengeId,
        solutionTitle: title.trim(),
        repoUrl: repoUrl.trim(),
        summary: summary.trim(),
      })
    );

    try {
      await submitMutation.mutateAsync({
        challengeId,
        title: title.trim(),
        repoUrl: repoUrl.trim(),
        summary: summary.trim(),
        isDraft,
      });
      Alert.alert(
        isDraft ? 'Draft Saved' : 'Solution Submitted',
        isDraft
          ? 'Your draft has been saved.'
          : 'Your final solution was submitted successfully.',
        [{ text: 'OK', onPress: () => navigation.navigate('Main', { screen: 'About' }) }]
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to submit solution. Please try again.'
      );
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Submit Solution"
        bellRoute="ParticipantNotifications"
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heading}>Submit Your Solution</Text>

          <TextField
            label="Solution Title"
            placeholder="e.g. Predictive Bus Mesh Routing Engine"
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (errorMessage) setErrorMessage(null);
            }}
          />
          <TextField
            label="Repository / Live Demo URL"
            placeholder="e.g. https://github.com/team/project"
            value={repoUrl}
            onChangeText={(text) => {
              setRepoUrl(text);
              if (errorMessage) setErrorMessage(null);
            }}
            autoCapitalize="none"
          />
          <TextField
            label="Technical Summary"
            placeholder="Describe your approach, architecture, and key results..."
            value={summary}
            onChangeText={(text) => {
              setSummary(text);
              if (errorMessage) setErrorMessage(null);
            }}
            tall
          />

          {errorMessage ? (
            <Text className="text-red-500 text-xs mt-1 ml-4 font-medium">
              {errorMessage}
            </Text>
          ) : null}

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ParticipantUploadFiles')}
            style={styles.dropzone}
          >
            <UploadCloud size={28} color="#7E5DF6" />
            <Text style={styles.dropzoneTitle}>
              Tap to upload solution files
            </Text>
            <Text style={styles.dropzoneSub}>
              PDF, ZIP, PPTX or GitHub archive (max 50 MB)
            </Text>
          </TouchableOpacity>

          <Button
            title="Submit Final Solution"
            onPress={() => handleSubmit(false)}
            loading={submitMutation.isPending}
            fullWidth
            size="lg"
          />

          <Button
            title="Save Draft"
            variant="outline"
            onPress={() => handleSubmit(true)}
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
    gap: 14,
  },
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
  },
  dropzone: {
    backgroundColor: '#F2F4F8',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(126,93,246,0.55)',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dropzoneTitle: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#000000',
  },
  dropzoneSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
    textAlign: 'center',
  },
});
