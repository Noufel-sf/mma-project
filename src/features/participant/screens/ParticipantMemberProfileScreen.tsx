import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type MemberProfileRouteProp = RouteProp<
  RootStackParamList,
  'ParticipantMemberProfile'
>;

export const ParticipantMemberProfileScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<MemberProfileRouteProp>();
  const currentUser = useAppSelector((state) => state.auth.user);

  const params = route.params ?? {};
  const isCurrentUser = Boolean(params.userId && params.userId === currentUser?.id);

  const displayName =
    params.fullName ||
    (isCurrentUser ? currentUser?.fullName : undefined) ||
    (params.role === 'LEADER' ? 'Team Leader' : 'Team Member');

  const displayEmail =
    params.email || (isCurrentUser ? currentUser?.email : undefined);

  const initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'P';

  const roleLabel = params.role === 'LEADER' ? 'Team Leader' : 'Team Member';
  const statusLabel = params.status ?? 'ACCEPTED';

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Participant Profile"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          <Text style={styles.name}>{displayName}</Text>
          {displayEmail ? <Text style={styles.email}>{displayEmail}</Text> : null}

          <View style={styles.badgesRow}>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>{roleLabel}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                statusLabel === 'INVITED' ? styles.invitedBg : styles.acceptedBg,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  statusLabel === 'INVITED'
                    ? styles.invitedText
                    : styles.acceptedText,
                ]}
              >
                {statusLabel}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Team Membership</Text>

          {params.teamName ? (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Team</Text>
              <Text style={styles.infoValue}>{params.teamName}</Text>
            </View>
          ) : null}

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Role</Text>
            <Text style={styles.infoValue}>{roleLabel}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={styles.infoValue}>{statusLabel}</Text>
          </View>

          {params.invitedAt ? (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Invited On</Text>
              <Text style={styles.infoValue}>{params.invitedAt.slice(0, 10)}</Text>
            </View>
          ) : null}
        </View>

        {isCurrentUser ? (
          <Button
            title="Edit My Profile"
            onPress={() => navigation.navigate('EditProfile')}
            fullWidth
            size="lg"
          />
        ) : null}

        <Button
          title="Back to Team"
          variant="outline"
          onPress={() => navigation.goBack()}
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
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 16,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 24,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  avatarText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 24,
    color: '#7E5DF6',
  },
  name: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 21,
    color: '#0F172A',
    textAlign: 'center',
  },
  email: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13.5,
    color: '#6B7280',
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  roleBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  roleBadgeText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 12,
    color: '#7E5DF6',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  acceptedBg: {
    backgroundColor: '#DCFCE7',
  },
  invitedBg: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 12,
  },
  acceptedText: {
    color: '#15803D',
  },
  invitedText: {
    color: '#D97706',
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
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#0F172A',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  infoLabel: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13.5,
    color: '#6B7280',
  },
  infoValue: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
  },
});
