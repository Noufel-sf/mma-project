import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  useInviteTeamMemberMutation,
  useTeamMembersQuery,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';
import { ApiError } from '@/services/api/client';

type InviteMembersRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantInviteMembers'
>;

export const ParticipantInviteMembersScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<InviteMembersRouteProp>();
  const teamId = route.params?.teamId ?? '';
  const [email, setEmail] = useState('');
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [inlineSuccess, setInlineSuccess] = useState<string | null>(null);

  const inviteMutation = useInviteTeamMemberMutation();
  const { data: members = [] } = useTeamMembersQuery(teamId);
  const invitedMembers = members.filter((m) => m.status === 'INVITED');

  const handleSendInvite = () => {
    setInlineError(null);
    setInlineSuccess(null);

    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setInlineError('Please enter a valid teammate email address.');
      return;
    }
    if (!teamId) {
      setInlineError('Missing team ID.');
      return;
    }

    inviteMutation.mutate(
      { teamId, email: trimmed },
      {
        onSuccess: () => {
          setInlineSuccess(`Invitation sent to ${trimmed}.`);
          setEmail('');
        },
        onError: (err) => {
          setInlineError(
            err instanceof ApiError
              ? err.message
              : 'Unable to send invitation. Please try again.'
          );
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Invite Members"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Invite Teammate</Text>

        <TextField
          label="Teammate Email"
          placeholder="e.g. teammate@example.com"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (inlineError) setInlineError(null);
            if (inlineSuccess) setInlineSuccess(null);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          error={inlineError ?? undefined}
        />

        {inlineSuccess ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>{inlineSuccess}</Text>
          </View>
        ) : null}

        <Button
          title="Send Team Invitation"
          onPress={handleSendInvite}
          loading={inviteMutation.isPending}
          fullWidth
          size="lg"
        />

        <Text style={styles.subHeading}>
          Pending Team Invitations ({invitedMembers.length})
        </Text>

        {invitedMembers.length === 0 ? (
          <EmptyState
            title="No Pending Invitations"
            description="Send an invitation above to add teammates to your team."
          />
        ) : (
          invitedMembers.map((inv) => {
            const name =
              inv.fullName ||
              inv.userFullName ||
              inv.name ||
              inv.email ||
              inv.userEmail ||
              'Invited Member';
            return (
              <TouchableOpacity
                key={inv.id}
                activeOpacity={0.8}
                onPress={() =>
                  navigation.navigate('ParticipantMemberProfile', {
                    userId: inv.userId,
                    fullName: name,
                    email: inv.email || inv.userEmail,
                    role: inv.role,
                    status: inv.status,
                    invitedAt: inv.invitedAt,
                  })
                }
                style={styles.solverCard}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.solverName}>{name}</Text>
                  <Text style={styles.solverSkills}>
                    Role: {inv.role} · Invited {inv.invitedAt?.slice(0, 10) || ''}
                  </Text>
                </View>
                <View style={styles.invitedBadge}>
                  <Text style={styles.invitedText}>{inv.status}</Text>
                </View>
              </TouchableOpacity>
            );
          })
        )}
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
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 16,
  },
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#0F172A',
  },
  subHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#0F172A',
    marginTop: 4,
  },
  successBox: {
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  successText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#047857',
  },
  solverCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  solverName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#111827',
  },
  solverSkills: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12.5,
    color: '#6B7280',
  },
  invitedBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  invitedText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 12,
    color: '#D97706',
  },
});
