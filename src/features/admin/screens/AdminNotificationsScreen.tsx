import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAdminNotificationsQuery } from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';

type FilterTab = 'All' | 'Unread' | 'Reports' | 'Moderation';

export const AdminNotificationsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: notifications = [] } = useAdminNotificationsQuery();
  const [filter, setFilter] = useState<FilterTab>('All');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filtered = notifications.filter((item) => {
    if (filter === 'Unread') return item.unread;
    if (filter === 'Reports') return item.category === 'Reports';
    if (filter === 'Moderation') return item.category === 'Moderation';
    return true;
  });

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: 'All', label: `All (${notifications.length})` },
    { key: 'Unread', label: `Unread (${unreadCount})` },
    { key: 'Reports', label: 'Reports' },
    { key: 'Moderation', label: 'Moderation' },
  ];

  const handleTap = (category: string) => {
    if (category === 'Reports') {
      navigation.navigate('Main', { screen: 'Teams' });
    } else if (category === 'Moderation') {
      navigation.navigate('AdminChallengeModerationQueue');
    } else if (category === 'Payments') {
      navigation.navigate('Main', { screen: 'About' });
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Notifications"
        unreadCount={unreadCount}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Text style={styles.unreadHeading}>Unread Alerts ({unreadCount})</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Main', { screen: 'Teams' })}
            style={styles.createBtn}
          >
            <Text style={styles.createBtnText}>+ Create & Send</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setFilter(tab.key)}
                style={[
                  styles.filterChip,
                  active ? styles.chipActive : styles.chipIdle,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    active ? styles.chipTextActive : styles.chipTextIdle,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Admin Notifications"
            description="You're all caught up! Moderation, report, and payment alerts will appear here."
          />
        ) : (
          filtered.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => handleTap(item.category)}
              style={[
                styles.notifCard,
                item.unread ? styles.notifUnread : styles.notifRead,
              ]}
            >
              <View style={styles.notifHeader}>
                <View style={styles.notifTitleWrap}>
                  {item.unread ? <View style={styles.unreadDot} /> : null}
                  <Text style={styles.notifTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                </View>
                <Text style={styles.timeText}>{item.timeAgo}</Text>
              </View>
              <Text style={styles.notifBody}>{item.body}</Text>
            </TouchableOpacity>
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
    paddingHorizontal: 30,
    paddingTop: 8,
    paddingBottom: 110,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unreadHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#111827',
  },
  createBtn: {
    backgroundColor: '#7E5DF6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  createBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#FFFFFF',
  },
  tabsRow: {
    gap: 6,
    paddingVertical: 2,
  },
  filterChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: '#7E5DF6',
    borderColor: '#7E5DF6',
  },
  chipIdle: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAECEF',
  },
  chipText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
  },
  chipTextActive: { color: '#FFFFFF' },
  chipTextIdle: { color: '#374151' },
  notifCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 5,
  },
  notifUnread: {
    backgroundColor: '#FAF8FF',
    borderColor: '#DDD6FE',
  },
  notifRead: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAECEF',
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  notifTitleWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#7E5DF6',
  },
  notifTitle: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#111827',
  },
  timeText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 11,
    color: '#6B7280',
  },
  notifBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
});
