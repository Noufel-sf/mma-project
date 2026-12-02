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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useAdminDecideProviderMutation,
  useAdminProvidersQuery,
} from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';
import { AdminProviderItem } from '@/services/api/adminService';

type ProviderTab = AdminProviderItem['tab'];
const TABS: ProviderTab[] = ['Pending', 'Active', 'Unpaid', 'Updates'];

export const AdminProvidersScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: providers = [] } = useAdminProvidersQuery();
  const decideMutation = useAdminDecideProviderMutation();
  const [activeTab, setActiveTab] = useState<ProviderTab>('Pending');
  const [search, setSearch] = useState('');

  const filtered = providers.filter(
    (p) =>
      p.tab === activeTab &&
      (!search.trim() ||
        p.name.toLowerCase().includes(search.trim().toLowerCase()))
  );

  const badgeStyles = (tone: AdminProviderItem['badgeTone']) => {
    if (tone === 'success') return { bg: '#ECFDF5', text: '#059669' };
    if (tone === 'danger') return { bg: '#FEF2F2', text: '#DC2626' };
    if (tone === 'purple') return { bg: '#F4F0FF', text: '#5E38F4' };
    return { bg: '#FFF7ED', text: '#B45309' };
  };

  const handleDecision = (
    id: string,
    action: 'approve' | 'reject' | 'suspend',
    label: string,
    name: string
  ) => {
    decideMutation.mutate(
      { id, action },
      {
        onSuccess: () => {
          Alert.alert(label, `${label} applied for ${name}.`);
        },
        onError: (err) => {
          Alert.alert(
            'Action Failed',
            err instanceof Error ? err.message : 'Unable to update provider status.'
          );
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Providers"
        showBack={navigation.canGoBack()}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.subTabsBar}>
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.subTab, active && styles.subTabActive]}
              >
                <Text
                  style={[
                    styles.subTabText,
                    active ? styles.subTabTextActive : styles.subTabTextIdle,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {(activeTab === 'Pending' || activeTab === 'Active') && (
          <View style={styles.searchBox}>
            <Search size={18} color="#9CA3AF" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={
                activeTab === 'Pending'
                  ? 'Search pending provider accounts...'
                  : 'Search approved active providers...'
              }
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
            <SlidersHorizontal size={18} color="#7E5DF6" />
          </View>
        )}

        {activeTab === 'Unpaid' && (
          <Text style={styles.sectionHeading}>
            Unpaid Provider Accounts ({filtered.length})
          </Text>
        )}

        {activeTab === 'Updates' && (
          <Text style={styles.sectionHeading}>
            Profile Update Requests ({filtered.length})
          </Text>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            title={`No ${activeTab} Providers`}
            description={`There are no provider accounts in "${activeTab}" right now.`}
          />
        ) : (
          filtered.map((item) => {
          const tone = badgeStyles(item.badgeTone);
          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.cardName}>{item.name}</Text>
                <View style={[styles.badge, { backgroundColor: tone.bg }]}>
                  <Text style={[styles.badgeText, { color: tone.text }]}>
                    {item.badgeLabel}
                  </Text>
                </View>
              </View>

              <View style={{ gap: 2 }}>
                <Text style={styles.cardMeta}>{item.subtitle}</Text>
                {item.metaLine ? (
                  <Text style={styles.cardMeta}>{item.metaLine}</Text>
                ) : null}
              </View>

              {activeTab === 'Pending' && (
                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() =>
                      handleDecision(item.id, 'reject', 'Rejected', item.name)
                    }
                    disabled={decideMutation.isPending}
                    style={styles.redBtn}
                  >
                    <Text style={styles.redBtnText}>Reject</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      handleDecision(item.id, 'approve', 'Approved', item.name)
                    }
                    disabled={decideMutation.isPending}
                    style={styles.purpleBtn}
                  >
                    <Text style={styles.purpleBtnText}>Approve</Text>
                  </TouchableOpacity>
                </View>
              )}

              {activeTab === 'Active' && (
                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(item.name, `${item.subtitle}\n${item.metaLine}`)
                    }
                    style={styles.softPurpleBtn}
                  >
                    <Text style={styles.softPurpleBtnText}>View</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      handleDecision(item.id, 'suspend', 'Suspended', item.name)
                    }
                    disabled={decideMutation.isPending}
                    style={styles.redBtn}
                  >
                    <Text style={styles.redBtnText}>Suspend</Text>
                  </TouchableOpacity>
                </View>
              )}

              {activeTab === 'Unpaid' && (
                <TouchableOpacity
                  onPress={() => navigation.navigate('Main', { screen: 'About' })}
                  style={styles.purpleBtnFull}
                >
                  <Text style={styles.purpleBtnText}>Review Payment Status</Text>
                </TouchableOpacity>
              )}

              {activeTab === 'Updates' && (
                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    onPress={() =>
                      handleDecision(item.id, 'reject', 'Refused Update', item.name)
                    }
                    disabled={decideMutation.isPending}
                    style={styles.redBtn}
                  >
                    <Text style={styles.redBtnText}>Refuse Update</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      handleDecision(item.id, 'approve', 'Accepted Update', item.name)
                    }
                    disabled={decideMutation.isPending}
                    style={styles.purpleBtn}
                  >
                    <Text style={styles.purpleBtnText}>Accept Update</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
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
    paddingBottom: 120,
    gap: 12,
  },
  subTabsBar: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    height: 42,
    padding: 4,
    gap: 3,
  },
  subTab: {
    flex: 1,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subTabActive: {
    backgroundColor: '#7E5DF6',
  },
  subTabText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
  },
  subTabTextActive: {
    color: '#FFFFFF',
  },
  subTabTextIdle: {
    color: '#374151',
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
  sectionHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
    color: '#111827',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 15,
    paddingVertical: 13,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
    color: '#111827',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
  },
  cardMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  redBtn: {
    flex: 1,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCD3D3',
    borderRadius: 999,
    paddingVertical: 7,
    alignItems: 'center',
  },
  redBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#DC2626',
  },
  purpleBtn: {
    flex: 1,
    backgroundColor: '#7E5DF6',
    borderRadius: 999,
    paddingVertical: 7,
    alignItems: 'center',
  },
  purpleBtnFull: {
    backgroundColor: '#7E5DF6',
    borderRadius: 999,
    paddingVertical: 7,
    alignItems: 'center',
  },
  purpleBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#FFFFFF',
  },
  softPurpleBtn: {
    flex: 1,
    backgroundColor: '#F4F0FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 999,
    paddingVertical: 7,
    alignItems: 'center',
  },
  softPurpleBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#5E38F4',
  },
});
