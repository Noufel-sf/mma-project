import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { EligibleSolverItem } from '@/services/api/participantService';

export const ParticipantInviteMembersScreen: React.FC = () => {
  const [search, setSearch] = useState('');
  const [solvers, setSolvers] = useState<EligibleSolverItem[]>([]);

  const filtered = solvers.filter(
    (s) =>
      !search.trim() ||
      s.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      s.skills.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleInvite = (id: string) => {
    setSolvers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, invited: true } : s))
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
      >
        <View style={styles.searchBox}>
          <Search size={18} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search solvers by name or skill..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <SlidersHorizontal size={18} color="#7E5DF6" />
        </View>

        <Text style={styles.heading}>Suggested Eligible Solvers</Text>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Eligible Solvers"
            description="No eligible solvers matched your search or are available to invite right now."
          />
        ) : (
          filtered.map((solver) => (
            <View key={solver.id} style={styles.solverCard}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.solverName}>{solver.name}</Text>
                <Text style={styles.solverSkills}>{solver.skills}</Text>
              </View>
              {solver.invited ? (
                <View style={styles.invitedBadge}>
                  <Text style={styles.invitedText}>Invited</Text>
                </View>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleInvite(solver.id)}
                  style={styles.inviteBtn}
                >
                  <Text style={styles.inviteBtnText}>Invite</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E3E4',
    borderRadius: 24,
    height: 54,
    paddingHorizontal: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.04,
    shadowRadius: 13,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontSize: 14,
    color: '#000000',
  },
  heading: {
    fontFamily: 'Cairo-Bold',
    fontSize: 17,
    color: '#000000',
  },
  solverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 14,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  solverName: {
    fontFamily: 'Cairo-Bold',
    fontSize: 15,
    color: '#000000',
  },
  solverSkills: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#5A6270',
  },
  inviteBtn: {
    backgroundColor: '#7E5DF6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  inviteBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontSize: 13,
    color: '#FFFFFF',
  },
  invitedBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  invitedText: {
    fontFamily: 'Cairo-SemiBold',
    fontSize: 13,
    color: '#7E5DF6',
  },
});
