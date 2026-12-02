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
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  useParticipantSubmissionsQuery,
  useUpdateParticipantSubmissionMutation,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

type EditSubRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantEditSubmission'
>;

export const ParticipantEditSubmissionScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<EditSubRouteProp>();
  const submissionId = route.params?.submissionId ?? 'psub-1';

  const { data: submissions = [] } = useParticipantSubmissionsQuery();
  const current =
    submissions.find((s) => s.id === submissionId) ?? submissions[0];

  const [title, setTitle] = useState(
    current?.title ?? 'Predictive Bus Mesh Routing Engine v2.1'
  );
  const [repoUrl, setRepoUrl] = useState(
    current?.repoUrl ?? 'https://github.com/atlas-builders/bus-mesh'
  );
  const [changeNotes, setChangeNotes] = useState(
    'Added Redis benchmark & Route 12 fix.'
  );

  const updateMutation = useUpdateParticipantSubmissionMutation();

  const handleUpdate = async () => {
    await updateMutation.mutateAsync({
      submissionId,
      payload: { title, repoUrl, changeNotes },
    });
    Alert.alert('Updated', 'Your submission changes have been saved.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Edit Submission"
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
          <View style={styles.infoBanner}>
            <Text style={styles.bannerTag}>
              Edits Allowed Until Dec 18, 2026 · 23:59
            </Text>
            <Text style={styles.bannerText}>
              Challenge rules permit solution updates before evaluation locks.
            </Text>
          </View>

          <TextField
            label="Submission Title"
            placeholder="e.g. Predictive Bus Mesh Routing Engine"
            value={title}
            onChangeText={setTitle}
          />
          <TextField
            label="Repository URL"
            placeholder="e.g. https://github.com/team/project"
            value={repoUrl}
            onChangeText={setRepoUrl}
            autoCapitalize="none"
          />
          <TextField
            label="Change Notes"
            placeholder="Summarize what you updated in this revision..."
            value={changeNotes}
            onChangeText={setChangeNotes}
            tall
          />

          <Button
            title="Update Submission"
            onPress={handleUpdate}
            loading={updateMutation.isPending}
            fullWidth
            size="lg"
          />

          <Button
            title="Cancel Changes"
            variant="outline"
            onPress={() => navigation.goBack()}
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
  infoBanner: {
    backgroundColor: '#EBE5F7',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 6,
  },
  bannerTag: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  bannerText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#000000',
  },
});
