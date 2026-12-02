import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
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
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useAdminActionReportMutation,
  useAdminReportsQuery,
  useAdminSendNotificationMutation,
} from '@/hooks/queries/useAdminQueries';

type ReportTab = 'Open' | 'Resolved' | 'Notify';
type AudienceType = 'User (Participant)' | 'Challenge Provider' | 'All Users';

export const AdminReportsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { data: reports = [] } = useAdminReportsQuery();
  const actionReportMutation = useAdminActionReportMutation();
  const sendNotifMutation = useAdminSendNotificationMutation();

  const [tab, setTab] = useState<ReportTab>('Open');
  const [search, setSearch] = useState('');
  const [audience, setAudience] =
    useState<AudienceType>('User (Participant)');
  const [recipient, setRecipient] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');

  const openReports = reports.filter(
    (r) => r.status === 'New' || r.status === 'Open'
  );
  const resolvedReports = reports.filter(
    (r) =>
      (r.status === 'Resolved' || r.status === 'Closed') &&
      (!search.trim() ||
        r.codeTitle.toLowerCase().includes(search.trim().toLowerCase()))
  );

  const handleSendNotification = async () => {
    await sendNotifMutation.mutateAsync({
      audience,
      recipient,
      title: notifTitle,
      body: notifBody,
    });
    Alert.alert('Notification Sent', `Delivered to ${recipient}.`);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title={tab === 'Notify' ? 'Send Notification' : 'Reports & Complaints'}
        showBack={navigation.canGoBack()}
        bellRoute="AdminNotifications"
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
          <View style={styles.tabsBar}>
            {(
              [
                { key: 'Open', label: `Open (${openReports.length * 2})` },
                { key: 'Resolved', label: 'Resolved' },
                { key: 'Notify', label: 'Notify' },
              ] as Array<{ key: ReportTab; label: string }>
            ).map((item) => {
              const active = tab === item.key;
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => setTab(item.key)}
                  style={[styles.tabPill, active && styles.tabPillActive]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      active ? styles.tabTextActive : styles.tabTextIdle,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {tab === 'Open' &&
            openReports.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.redTitle}>{item.codeTitle}</Text>
                  <View
                    style={[
                      styles.badge,
                      item.status === 'New'
                        ? styles.newBg
                        : styles.openBg,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        item.status === 'New'
                          ? styles.newText
                          : styles.openText,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>

                <View style={{ gap: 2 }}>
                  <Text style={styles.metaText}>{item.sourceLine}</Text>
                  <Text style={styles.metaText}>{item.detailLine}</Text>
                </View>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() =>
                      actionReportMutation.mutate(
                        { id: item.id, action: 'investigate' },
                        {
                          onSuccess: () =>
                            Alert.alert('Investigate', `Opened ${item.codeTitle}.`),
                          onError: (err) =>
                            Alert.alert(
                              'Error',
                              err instanceof Error ? err.message : 'Unable to update report.'
                            ),
                        }
                      )
                    }
                    disabled={actionReportMutation.isPending}
                    style={styles.investigateBtn}
                  >
                    <Text style={styles.investigateText}>Investigate</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      actionReportMutation.mutate(
                        { id: item.id, action: 'resolve' },
                        {
                          onSuccess: () =>
                            Alert.alert('Resolved', `Marked ${item.codeTitle} resolved.`),
                          onError: (err) =>
                            Alert.alert(
                              'Error',
                              err instanceof Error ? err.message : 'Unable to resolve report.'
                            ),
                        }
                      )
                    }
                    disabled={actionReportMutation.isPending}
                    style={styles.resolveBtn}
                  >
                    <Text style={styles.resolveText}>Resolve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      actionReportMutation.mutate(
                        { id: item.id, action: 'close' },
                        {
                          onSuccess: () =>
                            Alert.alert('Closed', `Closed ${item.codeTitle}.`),
                          onError: (err) =>
                            Alert.alert(
                              'Error',
                              err instanceof Error ? err.message : 'Unable to close report.'
                            ),
                        }
                      )
                    }
                    disabled={actionReportMutation.isPending}
                    style={styles.closeBtn}
                  >
                    <Text style={styles.closeText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

          {tab === 'Resolved' && (
            <>
              <View style={styles.searchBox}>
                <Search size={18} color="#9CA3AF" />
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search resolved & closed reports..."
                  placeholderTextColor="#9CA3AF"
                  style={styles.searchInput}
                />
                <SlidersHorizontal size={18} color="#7E5DF6" />
              </View>

              {resolvedReports.map((item) => (
                <View key={item.id} style={styles.card}>
                  <View style={styles.cardTop}>
                    <Text style={styles.darkTitle}>{item.codeTitle}</Text>
                    <View
                      style={[
                        styles.badge,
                        item.status === 'Resolved'
                          ? styles.resolvedBg
                          : styles.closedBg,
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          item.status === 'Resolved'
                            ? styles.resolvedText
                            : styles.closedText,
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>
                  <View style={{ gap: 2 }}>
                    <Text style={styles.metaText}>{item.sourceLine}</Text>
                    <Text style={styles.metaText}>{item.detailLine}</Text>
                  </View>
                </View>
              ))}
            </>
          )}

          {tab === 'Notify' && (
            <>
              <View style={styles.card}>
                <Text style={styles.notifyHeading}>
                  Create & Send Notification
                </Text>

                <View style={styles.audienceWrap}>
                  {(
                    [
                      'User (Participant)',
                      'Challenge Provider',
                      'All Users',
                    ] as AudienceType[]
                  ).map((aud) => {
                    const active = audience === aud;
                    return (
                      <TouchableOpacity
                        key={aud}
                        onPress={() => setAudience(aud)}
                        style={[
                          styles.audienceChip,
                          active ? styles.audActive : styles.audIdle,
                        ]}
                      >
                        <Text
                          style={[
                            styles.audText,
                            active ? styles.audTextActive : styles.audTextIdle,
                          ]}
                        >
                          {aud}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Recipient Account</Text>
                  <TextInput
                    value={recipient}
                    onChangeText={setRecipient}
                    style={styles.inputField}
                  />
                </View>

                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Notification Title</Text>
                  <TextInput
                    value={notifTitle}
                    onChangeText={setNotifTitle}
                    style={styles.inputField}
                  />
                </View>

                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Message Body</Text>
                  <TextInput
                    value={notifBody}
                    onChangeText={setNotifBody}
                    multiline
                    style={styles.inputField}
                  />
                </View>

                <Button
                  title="Send Notification to User / Provider"
                  onPress={handleSendNotification}
                  loading={sendNotifMutation.isPending}
                  fullWidth
                  size="lg"
                />
              </View>

              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.recentHeading}>
                    Recent Sent Notifications
                  </Text>
                  <View style={[styles.badge, styles.resolvedBg]}>
                    <Text style={[styles.badgeText, styles.resolvedText]}>
                      Delivered
                    </Text>
                  </View>
                </View>
                <Text style={styles.metaText}>
                  • To: Amina Benali (Participant) · Report #REP-110 update
                </Text>
                <Text style={styles.metaText}>
                  • To: TechVision Solutions (Provider) · Fee #TX-98412 receipt
                </Text>
              </View>
            </>
          )}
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
    paddingBottom: 120,
    gap: 10,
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
  tabTextActive: {
    color: '#FFFFFF',
  },
  tabTextIdle: {
    color: '#374151',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  redTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#DC2626',
  },
  darkTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#111827',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  newBg: { backgroundColor: '#FEF2F2' },
  newText: { color: '#DC2626' },
  openBg: { backgroundColor: '#FFF7ED' },
  openText: { color: '#B45309' },
  resolvedBg: { backgroundColor: '#ECFDF5' },
  resolvedText: { color: '#059669' },
  closedBg: { backgroundColor: '#F3F4F6' },
  closedText: { color: '#374151' },
  badgeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
  },
  metaText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 6,
  },
  investigateBtn: {
    flex: 1,
    backgroundColor: '#F4F0FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 999,
    paddingVertical: 6,
    alignItems: 'center',
  },
  investigateText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#5E38F4',
  },
  resolveBtn: {
    flex: 1,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 999,
    paddingVertical: 6,
    alignItems: 'center',
  },
  resolveText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#059669',
  },
  closeBtn: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#EAECEF',
    borderRadius: 999,
    paddingVertical: 6,
    alignItems: 'center',
  },
  closeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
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
  notifyHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
    color: '#111827',
  },
  audienceWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  audienceChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  audActive: {
    backgroundColor: '#7E5DF6',
  },
  audIdle: {
    backgroundColor: '#F3F4F6',
  },
  audText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
  },
  audTextActive: { color: '#FFFFFF' },
  audTextIdle: { color: '#374151' },
  inputBox: {
    backgroundColor: '#FAF8FF',
    borderWidth: 1,
    borderColor: '#EAECEF',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 2,
  },
  inputLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#5E38F4',
  },
  inputField: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 12,
    color: '#111827',
    padding: 0,
  },
  recentHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#111827',
  },
});
