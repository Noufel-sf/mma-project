import React, { useState } from 'react';
import {
  Alert,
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
import {
  useAdminRestrictUserMutation,
  useAdminUsersQuery,
} from '@/hooks/queries/useAdminQueries';

export const AdminUserManagementScreen: React.FC = () => {
  const { data: users = [] } = useAdminUsersQuery();
  const restrictMutation = useAdminRestrictUserMutation();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = users.filter(
    (u) =>
      !search.trim() ||
      u.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      u.meta.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="User Management"
        bellRoute="AdminNotifications"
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
            placeholder="Search users by name, email, account type..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <SlidersHorizontal size={18} color="#7E5DF6" />
        </View>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Users Found"
            description="No user accounts match your current search query."
          />
        ) : (
          filtered.map((user) => {
            const isProvider = user.role === 'Provider';
            return (
              <View key={user.id} style={styles.card}>
                <View style={styles.topRow}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <View
                    style={[
                      styles.roleBadge,
                      isProvider ? styles.providerBadge : styles.seekerBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.roleText,
                        isProvider ? styles.providerText : styles.seekerText,
                      ]}
                    >
                      {isProvider ? 'Challenge Provider' : 'Solution Seeker'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.userMeta}>{user.meta}</Text>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert('Inspect Account', `${user.name}\n${user.meta}`)
                    }
                    style={styles.ghostBtn}
                  >
                    <Text style={styles.ghostText}>Inspect</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      restrictMutation.mutate(
                        { id: user.id, restricted: !user.restricted },
                        {
                          onSuccess: () => {
                            Alert.alert(
                              user.restricted ? 'Account Unblocked' : 'Account Restricted',
                              `Status updated for ${user.name}.`
                            );
                          },
                          onError: (err) => {
                            Alert.alert(
                              'Update Failed',
                              err instanceof Error ? err.message : 'Unable to update user status.'
                            );
                          },
                        }
                      )
                    }
                    disabled={restrictMutation.isPending}
                    style={styles.restrictBtn}
                  >
                    <Text style={styles.restrictText}>
                      {user.restricted ? 'Unrestrict' : 'Restrict'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}

        {/* Table/PaginationBar */}
        {filtered.length > 0 ? (
          <View style={styles.paginationBar}>
            <TouchableOpacity onPress={() => setPage((p) => Math.max(1, p - 1))}>
              <Text style={styles.prevText}>Prev</Text>
            </TouchableOpacity>
            <View style={styles.pagesRow}>
              {[1, 2, 3, 4].map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPage(p)}
                  style={[styles.pagePill, page === p && styles.pagePillActive]}
                >
                  <Text
                    style={[
                      styles.pageNum,
                      page === p ? styles.pageNumActive : styles.pageNumIdle,
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity onPress={() => setPage((p) => Math.min(4, p + 1))}>
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 30,
    paddingTop: 8,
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
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 8,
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
  userName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  seekerBadge: {
    backgroundColor: '#EBE5F7',
  },
  providerBadge: {
    backgroundColor: 'rgba(181,203,252,0.4)',
  },
  roleText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  seekerText: {
    color: '#7E5DF6',
  },
  providerText: {
    color: '#000000',
  },
  userMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  ghostBtn: {
    flex: 1,
    height: 40,
    borderRadius: 24,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#7E5DF6',
  },
  restrictBtn: {
    flex: 1,
    height: 40,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF0500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restrictText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#FF0500',
  },
  paginationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EFF3',
    borderRadius: 20,
    height: 44,
    paddingHorizontal: 14,
  },
  prevText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#9CA3AF',
  },
  nextText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#7E5DF6',
  },
  pagesRow: {
    flexDirection: 'row',
    gap: 6,
  },
  pagePill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
    backgroundColor: '#F2F4F8',
  },
  pagePillActive: {
    backgroundColor: '#7E5DF6',
  },
  pageNum: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  pageNumActive: {
    color: '#FFFFFF',
  },
  pageNumIdle: {
    color: '#5A6270',
  },
});
