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
  useMarkParticipantNotificationsReadMutation,
  useParticipantNotificationsQuery,
} from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

type FilterTab = 'All' | 'Unread' | 'Teams' | 'Results';

export const ParticipantNotificationsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: notifications = [] } = useParticipantNotificationsQuery();
  const markReadMutation = useMarkParticipantNotificationsReadMutation();
  const [filter, setFilter] = useState<FilterTab>('All');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filtered = notifications.filter((item) => {
    if (filter === 'Unread') return item.unread;
    if (filter === 'Teams') return item.category === 'Teams';
    if (filter === 'Results') return item.category === 'Results';
    return true;
  });

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: 'All', label: `All (${notifications.length})` },
    { key: 'Unread', label: `Unread (${unreadCount})` },
    { key: 'Teams', label: 'Teams' },
    { key: 'Results', label: 'Results' },
  ];

  const handleTap = (category: string) => {
    if (category === 'Teams') {
      navigation.navigate('ParticipantTeamInvitation');
    } else if (category === 'Results') {
      navigation.navigate('ParticipantEvaluationResult', {});
    } else if (category === 'Reports') {
      navigation.navigate('ParticipantReportComplaint');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Notifications"
        unreadCount={unreadCount}
        bellRoute="ParticipantNotifications"
      />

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
            description="You're all caught up! Alerts about teams, submissions, and results will appear here."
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
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 14,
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
