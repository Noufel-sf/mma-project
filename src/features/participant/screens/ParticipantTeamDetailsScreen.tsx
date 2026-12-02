import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight } from 'lucide-react-native';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useParticipantInvitationsQuery,
  useParticipantTeamsQuery,
  useTeamMembersQuery,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';
import { TeamMemberDto } from '@/services/api/swaggerTypes';
import { useAppSelector } from '@/store/hooks';

type TeamDetailsRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantTeamDetails'
>;

export const ParticipantTeamDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<TeamDetailsRouteProp>();
  const currentUser = useAppSelector((state) => state.auth.user);
  const teamId = route.params?.teamId ?? '';
  const { data: teams = [], isLoading: teamsLoading } = useParticipantTeamsQuery();
  const team = teams.find((t) => t.id === teamId) ?? teams[0];
  const resolvedTeamId = team?.id ?? teamId;

  const { data: members = [], isLoading: membersLoading } =
    useTeamMembersQuery(resolvedTeamId);
  const { data: myInvitations = [] } = useParticipantInvitationsQuery();

  const resolveMemberName = (member: TeamMemberDto) =>
    member.fullName ||
    member.userFullName ||
    member.name ||
    (member.userId === currentUser?.id ? currentUser.fullName : undefined) ||
    member.email ||
    member.userEmail ||
    (member.role === 'LEADER' ? 'Team Leader' : 'Team Member');

  const openMemberProfile = (member: TeamMemberDto) => {
    navigation.navigate('ParticipantMemberProfile', {
      userId: member.userId,
      fullName: resolveMemberName(member),
      email:
        member.email ||
        member.userEmail ||
        (member.userId === currentUser?.id ? currentUser.email : undefined),
      role: member.role,
      status: member.status,
      invitedAt: member.invitedAt,
      teamName: team?.name,
    });
  };

  const acceptedMembers = members.filter((m) => m.status === 'ACCEPTED');
  const teamPendingInvitations = members.filter((m) => m.status === 'INVITED');
  const matchingIncoming = myInvitations.filter(
    (inv) => inv.id === resolvedTeamId
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Team Details"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {!teamsLoading && !team ? (
          <EmptyState
            title="Team Not Found"
            description="This team could not be loaded or no longer exists."
            actionLabel="Create a Team"
            onAction={() => navigation.navigate('ParticipantCreateTeam')}
          />
        ) : team ? (
          <>
            <View style={styles.card}>
              <View style={styles.topRow}>
                <Text style={styles.teamName}>{team.name}</Text>
                <View style={styles.roleBadge}>
                  <Text style={styles.roleBadgeText}>{team.role}</Text>
                </View>
              </View>
              <Text style={styles.challengeText}>{team.challengeTitle}</Text>
              <Text style={styles.membersSummary}>{team.membersSummary}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Team Members ({acceptedMembers.length})
              </Text>
              {membersLoading ? (
                <Text style={styles.emptyInline}>Loading members...</Text>
              ) : acceptedMembers.length === 0 ? (
                <Text style={styles.emptyInline}>
                  No accepted members yet. Invite teammates below.
                </Text>
              ) : (
                acceptedMembers.map((member) => (
                  <TouchableOpacity
                    key={member.id}
                    activeOpacity={0.75}
                    onPress={() => openMemberProfile(member)}
                    style={styles.memberRow}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.memberName}>
                        {resolveMemberName(member)}
                      </Text>
                      <Text style={styles.memberRole}>
                        {member.role === 'LEADER' ? 'Team Leader' : 'Team Member'}
                      </Text>
                    </View>
                    <ChevronRight size={18} color="#9CA3AF" />
                  </TouchableOpacity>
                ))
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Invitations ({teamPendingInvitations.length + matchingIncoming.length})
              </Text>
              {membersLoading ? (
                <Text style={styles.emptyInline}>Loading invitations...</Text>
              ) : teamPendingInvitations.length === 0 &&
                matchingIncoming.length === 0 ? (
                <Text style={styles.emptyInline}>
                  No pending invitations for this team right now.
                </Text>
              ) : (
                <>
                  {teamPendingInvitations.map((inv) => (
                    <TouchableOpacity
                      key={inv.id}
                      activeOpacity={0.75}
                      onPress={() => openMemberProfile(inv)}
                      style={styles.inviteRow}
                    >
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.memberName}>
                          {resolveMemberName(inv)}
                        </Text>
                        <Text style={styles.inviteMeta}>
                          Role: {inv.role} · Invited{' '}
                          {inv.invitedAt?.slice(0, 10) || ''}
                        </Text>
                      </View>
                      <View style={styles.invitedBadge}>
                        <Text style={styles.invitedBadgeText}>{inv.status}</Text>
                      </View>
                      <ChevronRight size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                  ))}
                  {matchingIncoming.map((inv) => (
                    <View key={`in-${inv.id}`} style={styles.inviteRow}>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.memberName}>{inv.teamName}</Text>
                        <Text style={styles.inviteMeta}>{inv.membersSummary}</Text>
                      </View>
                      <View style={styles.invitedBadge}>
                        <Text style={styles.invitedBadgeText}>
                          {inv.spotsLabel}
                        </Text>
                      </View>
                    </View>
                  ))}
                </>
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.subTitle}>Submission Status</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{team.submissionStatus}</Text>
              </View>
              {team.lastActivity ? (
                <Text style={styles.activityText}>{team.lastActivity}</Text>
              ) : null}
            </View>

            <Button
              title="Invite Members by Email"
              onPress={() =>
                navigation.navigate('ParticipantInviteMembers', {
                  teamId: resolvedTeamId,
                })
              }
              fullWidth
              size="lg"
            />

            <Button
              title="Go to Solution Submission"
              variant="outline"
              onPress={() =>
                navigation.navigate('ParticipantSubmitSolution', {
                  challengeId: resolvedTeamId,
                })
              }
              fullWidth
              size="lg"
            />
          </>
        ) : null}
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
  card: {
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  teamName: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 19,
    color: '#0F172A',
  },
  roleBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  roleBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  challengeText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 14,
    color: '#5A6270',
  },
  membersSummary: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#9CA3AF',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#0F172A',
  },
  emptyInline: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13.5,
    color: '#6B7280',
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  inviteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 10,
  },
  memberName: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
  },
  inviteMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12.5,
    color: '#6B7280',
  },
  memberRole: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#7E5DF6',
  },
  invitedBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  invitedBadgeText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 11.5,
    color: '#D97706',
  },
  subTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#0F172A',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  activityText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
});
