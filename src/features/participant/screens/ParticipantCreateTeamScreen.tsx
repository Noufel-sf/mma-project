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
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import { useCreateTeamMutation } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantCreateTeamScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const createTeamMutation = useCreateTeamMutation();

  const [name, setName] = useState('');
  const [challengeTitle, setChallengeTitle] = useState('');
  const [capacity, setCapacity] = useState('');
  const [bio, setBio] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCreate = async () => {
    setErrorMessage(null);
    if (!name.trim()) {
      setErrorMessage('Please enter a team name.');
      return;
    }
    try {
      const created = await createTeamMutation.mutateAsync({
        name: name.trim(),
        challengeTitle: challengeTitle.trim(),
        capacity: capacity.trim(),
        bio: bio.trim(),
      });
      navigation.navigate('ParticipantInviteMembers', { teamId: created.id });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to create team. Please try again.'
      );
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Create Team"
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
          <Text style={styles.heading}>Form a Challenge Team</Text>

          <TextField
            label="Team Name"
            placeholder="e.g. Atlas Builders"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errorMessage) setErrorMessage(null);
            }}
          />
          <TextField
            label="Target Challenge"
            placeholder="e.g. Smart Urban Mobility Optimizer"
            value={challengeTitle}
            onChangeText={setChallengeTitle}
          />
          <TextField
            label="Team Capacity"
            placeholder="e.g. 4 Members Max"
            value={capacity}
            onChangeText={setCapacity}
          />
          <TextField
            label="Team Bio / Needed Roles"
            placeholder="e.g. Looking for 1 Backend engineer & 1 ML specialist"
            value={bio}
            onChangeText={setBio}
          />

          {errorMessage ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          <Button
            title="Create Team & Invite Members"
            onPress={handleCreate}
            loading={createTeamMutation.isPending}
            fullWidth
            size="lg"
          />

          <Button
            title="Cancel"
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
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 24,
    color: '#000000',
  },
  errorBox: {
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  errorText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#DC2626',
  },
});
