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
import {
  useMarkNotificationsReadMutation,
  useProviderNotificationsQuery,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';

type FilterTab = 'All' | 'Unread' | 'Submissions' | 'Reports';

export const ProviderNotificationsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: notifications = [] } = useProviderNotificationsQuery();
  const markReadMutation = useMarkNotificationsReadMutation();
  const [filter, setFilter] = useState<FilterTab>('All');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filtered = notifications.filter((item) => {
    if (filter === 'Unread') return item.unread;
    if (filter === 'Submissions') return item.category === 'Submissions';
    if (filter === 'Reports') return item.category === 'Reports';
    return true;
  });

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: 'All', label: `All (${notifications.length})` },
    { key: 'Unread', label: `Unread (${unreadCount})` },
    { key: 'Submissions', label: 'Submissions' },
    { key: 'Reports', label: 'Reports' },
  ];

  const handleTapNotification = (category: string) => {
    if (category === 'Submissions') {
      navigation.navigate('ProviderSubmissionsList', {});
    } else if (category === 'Reports') {
      navigation.navigate('ProviderReportComplaint');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Notifications" unreadCount={unreadCount} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Text style={styles.unreadHeading}>Unread Alerts ({unreadCount})</Text>
          <TouchableOpacity onPress={() => markReadMutation.mutate()}>
            <Text style={styles.markReadText}>Mark All Read</Text>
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
            title="No Notifications"
            description="You're all caught up! Alerts about submissions and challenge reviews will appear here."
          />
        ) : (
          filtered.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => handleTapNotification(item.category)}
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
  markReadText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12.5,
    color: '#5E38F4',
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
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipTextIdle: {
    color: '#374151',
  },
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
