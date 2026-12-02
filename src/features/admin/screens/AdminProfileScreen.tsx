import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LogOut } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  useAdminPublicationFeeQuery,
  useAdminUpdatePublicationFeeMutation,
} from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { tokenStorage } from '@/services/storage/tokenStorage';

type ProfileTab = 'profile' | 'appdata';

export const AdminProfileScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { data: pubFee } = useAdminPublicationFeeQuery();
  const updateFeeMutation = useAdminUpdatePublicationFeeMutation();

  const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
  const [twoFactor, setTwoFactor] = useState(true);
  const [auditAlerts, setAuditAlerts] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [feeInput, setFeeInput] = useState<string | null>(null);

  const handleLogout = async () => {
    await tokenStorage.clearTokens();
    dispatch(logout());
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Admin Profile"
        showBack={navigation.canGoBack()}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tabsBar}>
          <TouchableOpacity
            onPress={() => setActiveTab('profile')}
            style={[
              styles.tabPill,
              activeTab === 'profile' && styles.tabPillActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'profile'
                  ? styles.tabTextActive
                  : styles.tabTextIdle,
              ]}
            >
              Admin Profile
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('appdata')}
            style={[
              styles.tabPill,
              activeTab === 'appdata' && styles.tabPillActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'appdata'
                  ? styles.tabTextActive
                  : styles.tabTextIdle,
              ]}
            >
              App Data Management
            </Text>
          </TouchableOpacity>
        </View>

        {/* Admin Hero Card */}
        <View style={styles.card}>
          <View style={styles.heroRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>KA</Text>
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.adminName}>Karim Amrani</Text>
              <Text style={styles.adminSub}>
                Super Administrator · Point 43 HQ
              </Text>
              <View style={styles.badgeRow}>
                <View style={styles.adminBadge}>
                  <Text style={styles.adminBadgeText}>Administrator</Text>
                </View>
                <Text style={styles.internalText}>Internal Access</Text>
              </View>
            </View>
          </View>
        </View>

        {activeTab === 'profile' ? (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Admin Credentials</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Full Name</Text>
                <Text style={styles.val}>Karim Amrani</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Admin Email</Text>
                <Text style={styles.val}>admin@point43.dz</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Access Level</Text>
                <Text style={styles.val}>Super Admin (Internal)</Text>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
                style={styles.row}
              >
                <Text style={styles.label}>Password</Text>
                <Text style={styles.linkVal}>Update Password ›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Security & Session</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Two-Factor Auth (2FA)</Text>
                <Switch
                  value={twoFactor}
                  onValueChange={setTwoFactor}
                  trackColor={{ false: '#D1D5DB', true: '#7E5DF6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Real-Time Audit Alerts</Text>
                <Switch
                  value={auditAlerts}
                  onValueChange={setAuditAlerts}
                  trackColor={{ false: '#D1D5DB', true: '#7E5DF6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Session Timeout</Text>
                <Text style={styles.val}>30 Minutes</Text>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('AdminActivityLog')}
                style={styles.row}
              >
                <Text style={styles.label}>Activity & Audit Log</Text>
                <Text style={styles.linkVal}>View Log ›</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleLogout}
              style={styles.logoutBtn}
            >
              <LogOut size={16} color="#EF4444" />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Terms & Contact Info</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Support Email</Text>
                <Text style={styles.val}>support@point43.dz</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Helpdesk Phone</Text>
                <Text style={styles.val}>+213 21 00 43 00</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Terms of Service</Text>
                <Text style={styles.linkVal}>v2.4 · Edit ›</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Privacy Policy</Text>
                <Text style={styles.linkVal}>Published · Edit ›</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>General App Config</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Current Pub Fee</Text>
                <Text style={styles.val}>
                  {pubFee ? `${pubFee.amount.toLocaleString()} ${pubFee.currency}` : '--'}
                </Text>
              </View>
              <TextField
                label="Update Challenge Publication Fee"
                placeholder="e.g. 15000"
                value={
                  feeInput ??
                  (pubFee?.amount !== undefined ? String(pubFee.amount) : '')
                }
                onChangeText={setFeeInput}
                keyboardType="numeric"
              />
              <View style={styles.row}>
                <Text style={styles.label}>Maintenance Mode</Text>
                <Switch
                  value={maintenanceMode}
                  onValueChange={setMaintenanceMode}
                  trackColor={{ false: '#D1D5DB', true: '#7E5DF6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>

            <Button
              title="Save App Configuration"
              loading={updateFeeMutation.isPending}
              onPress={() => {
                const rawFee =
                  feeInput ??
                  (pubFee?.amount !== undefined ? String(pubFee.amount) : '');
                const amount = Number(rawFee);
                if (!rawFee.trim() || !Number.isFinite(amount) || amount < 0) {
                  Alert.alert('Invalid Fee', 'Please enter a valid numeric fee amount.');
                  return;
                }
                updateFeeMutation.mutate(
                  { amount, currency: pubFee?.currency ?? 'DZD' },
                  {
                    onSuccess: () =>
                      Alert.alert('Saved', 'Publication fee updated on server.'),
                    onError: (err) =>
                      Alert.alert(
                        'Save Failed',
                        err instanceof Error ? err.message : 'Unable to update fee.'
                      ),
                  }
                );
              }}
              fullWidth
              size="lg"
            />
          </>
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
    paddingHorizontal: 30,
    paddingTop: 8,
    paddingBottom: 120,
    gap: 12,
  },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    height: 42,
    padding: 4,
    gap: 3,
  },
  tabPill: {
    flex: 1,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: '#7E5DF6',
  },
  tabText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
  },
  tabTextActive: { color: '#FFFFFF' },
  tabTextIdle: { color: '#374151' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 15,
    paddingVertical: 13,
    gap: 9,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#FFFFFF',
  },
  adminName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#111827',
  },
  adminSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#6B7280',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  adminBadge: {
    backgroundColor: '#141518',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  adminBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#FFFFFF',
  },
  internalText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 11.5,
    color: '#059669',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
    color: '#111827',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 12.5,
    color: '#6B7280',
  },
  val: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12.5,
    color: '#111827',
  },
  linkVal: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12.5,
    color: '#5E38F4',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  logoutText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#EF4444',
  },
});
