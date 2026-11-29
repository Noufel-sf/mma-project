import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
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

  const [name, setName] = useState('Atlas Builders');
  const [challengeTitle, setChallengeTitle] = useState(
    'Smart Urban Mobility Optimizer'
  );
  const [capacity, setCapacity] = useState('4 Members Max');
  const [bio, setBio] = useState(
    'Looking for 1 Backend Go engineer & 1 ML specialist.'
  );

  const handleCreate = async () => {
    const created = await createTeamMutation.mutateAsync({
      name,
      challengeTitle,
      capacity,
      bio,
    });
    navigation.navigate('ParticipantInviteMembers', { teamId: created.id });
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

          <TextField label="Team Name" value={name} onChangeText={setName} />
          <TextField
            label="Target Challenge"
            value={challengeTitle}
            onChangeText={setChallengeTitle}
          />
          <TextField
            label="Team Capacity"
            value={capacity}
            onChangeText={setCapacity}
          />
          <TextField
            label="Team Bio / Needed Roles"
            value={bio}
            onChangeText={setBio}
          />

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
    fontSize: 24,
    color: '#000000',
  },
});
