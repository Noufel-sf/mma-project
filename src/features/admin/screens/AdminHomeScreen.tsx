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
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAdminDashboardQuery } from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';

type ChartTab = 'Growth' | 'Activity' | 'Order Trends';

export const AdminHomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: dashboard } = useAdminDashboardQuery();
  const [chartTab, setChartTab] = useState<ChartTab>('Growth');

  const kpis = [
    {
      value: dashboard?.totalRevenues ?? '1.84M DZD',
      label: 'Total Revenues',
      color: '#5E38F4',
    },
    {
      value: dashboard?.netProfits ?? '412.5K DZD',
      label: 'Net Profits',
      color: '#059669',
    },
    {
      value: dashboard?.totalOrders ?? '1,248',
      label: 'Total Orders',
      color: '#111827',
    },
    {
      value: dashboard?.paymentSuccess ?? '99.1%',
      label: 'Payment Success',
      color: '#059669',
    },
    {
      value: dashboard?.totalUsers ?? '4,892',
      label: 'Total Users',
      color: '#111827',
    },
    {
      value: dashboard?.openReports ?? '6 Open',
      label: 'Open Reports',
      color: '#DC2626',
    },
  ];

  const bars = dashboard?.chartBars ?? [];

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Admin Dashboard"
        showBack={false}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.overviewTitle}>Platform Overview</Text>
          <View style={styles.adminBadge}>
            <Text style={styles.adminBadgeText}>Administrator</Text>
          </View>
        </View>

        {/* 3x2 KPI Grid */}
        <View style={styles.kpiGrid}>
          {kpis.map((item) => (
            <View key={item.label} style={styles.kpiCard}>
              <Text style={[styles.kpiValue, { color: item.color }]}>
                {item.value}
              </Text>
              <Text style={styles.kpiLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Platform Statistics Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Platform Statistics</Text>
            <View style={styles.momBadge}>
              <Text style={styles.momText}>
                {dashboard?.momGrowth ?? '+18.4% MoM'}
              </Text>
            </View>
          </View>

          <View style={styles.chartTabs}>
            {(['Growth', 'Activity', 'Order Trends'] as ChartTab[]).map(
              (tab) => {
                const active = chartTab === tab;
                return (
                  <TouchableOpacity
                    key={tab}
                    onPress={() => setChartTab(tab)}
                    style={[
                      styles.chartTabPill,
                      active ? styles.chartTabActive : styles.chartTabIdle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chartTabText,
                        active
                          ? styles.chartTabTextActive
                          : styles.chartTabTextIdle,
                      ]}
                    >
                      {tab}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </View>

          <View style={styles.chartBarsBox}>
            {bars.map((bar) => (
              <View key={bar.month} style={styles.barGroup}>
                <View style={styles.barPair}>
                  <View
                    style={[
                      styles.barPurple,
                      {
                        height:
                          chartTab === 'Activity'
                            ? Math.round(bar.growthHeight * 0.85)
                            : bar.growthHeight,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.barGreen,
                      {
                        height:
                          chartTab === 'Order Trends'
                            ? Math.round(bar.orderHeight * 1.1)
                            : bar.orderHeight,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barMonth}>{bar.month}</Text>
              </View>
            ))}
          </View>

          <View style={styles.legendRow}>
            <Text style={styles.legendPurple}>● Growth & Activity</Text>
            <Text style={styles.legendGreen}>● Order Trends</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickCard}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Main', { screen: 'Challenges' })}
            style={styles.quickRow}
          >
            <Text style={styles.quickLabel}>Pending Provider Approvals</Text>
            <Text style={styles.quickPurple}>
              {dashboard?.pendingProvidersCount ?? 4} Pending ›
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Main', { screen: 'Teams' })}
            style={styles.quickRow}
          >
            <Text style={styles.quickLabel}>Open Reports & Complaints</Text>
            <Text style={styles.quickRed}>
              {dashboard?.openReportsCount ?? 6} Open ›
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('AdminChallengeModerationQueue')}
            style={styles.quickRow}
          >
            <Text style={styles.quickLabel}>Challenge Moderation Queue</Text>
            <Text style={styles.quickPurple}>14 Waiting ›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('AdminUserManagement')}
            style={styles.quickRow}
          >
            <Text style={styles.quickLabel}>User Management</Text>
            <Text style={styles.quickPurple}>Manage ›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('AdminActivityLog')}
            style={styles.quickRow}
          >
            <Text style={styles.quickLabel}>Audit & Activity Log</Text>
            <Text style={styles.quickPurple}>Inspect ›</Text>
          </TouchableOpacity>
        </View>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#111827',
  },
  adminBadge: {
    backgroundColor: '#141518',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  adminBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#FFFFFF',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  kpiCard: {
    width: '31.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAECEF',
    padding: 10,
    gap: 2,
  },
  kpiValue: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14.5,
  },
  kpiLabel: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 10.5,
    color: '#6B7280',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#111827',
  },
  momBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  momText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#059669',
  },
  chartTabs: {
    flexDirection: 'row',
    gap: 6,
  },
  chartTabPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  chartTabActive: {
    backgroundColor: '#7E5DF6',
  },
  chartTabIdle: {
    backgroundColor: '#F3F4F6',
  },
  chartTabText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
  },
  chartTabTextActive: {
    color: '#FFFFFF',
  },
  chartTabTextIdle: {
    color: '#374151',
  },
  chartBarsBox: {
    height: 128,
    backgroundColor: '#F9F9FD',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  barGroup: {
    alignItems: 'center',
    gap: 4,
  },
  barPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  barPurple: {
    width: 11,
    borderRadius: 4,
    backgroundColor: '#7E5DF6',
  },
  barGreen: {
    width: 11,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  barMonth: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 10.5,
    color: '#6B7280',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  legendPurple: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#7E5DF6',
  },
  legendGreen: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#059669',
  },
  quickCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 10,
  },
  quickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 12.5,
    color: '#111827',
  },
  quickPurple: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 12.5,
    color: '#5E38F4',
  },
  quickRed: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 12.5,
    color: '#DC2626',
  },
});
