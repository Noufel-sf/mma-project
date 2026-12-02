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
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAdminPaymentsQuery } from '@/hooks/queries/useAdminQueries';

type PaymentFilter = 'All' | 'Paid' | 'Pending' | 'Unpaid';

export const AdminPaymentsMonitorScreen: React.FC = () => {
  const navigation = useNavigation();
  const { data: payments = [] } = useAdminPaymentsQuery();
  const [filter, setFilter] = useState<PaymentFilter>('All');
  const [page, setPage] = useState(1);

  const filtered = payments.filter((item) => {
    if (filter === 'Paid') return item.status === 'Paid';
    if (filter === 'Pending') return item.status === 'Pending';
    if (filter === 'Unpaid') return item.status === 'Unpaid / Overdue';
    return true;
  });

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Payments"
        showBack={navigation.canGoBack()}
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={[styles.kpiVal, { color: '#059669' }]}>
              1.84M DZD
            </Text>
            <Text style={styles.kpiLbl}>Paid Total</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={[styles.kpiVal, { color: '#B45309' }]}>
              45,000 DZD
            </Text>
            <Text style={styles.kpiLbl}>Pending</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={[styles.kpiVal, { color: '#DC2626' }]}>
              30,000 DZD
            </Text>
            <Text style={styles.kpiLbl}>Unpaid</Text>
          </View>
        </View>

        <View style={styles.filtersRow}>
          {(
            [
              { key: 'All', label: 'All (42)', color: '#374151' },
              { key: 'Paid', label: 'Paid', color: '#059669' },
              { key: 'Pending', label: 'Pending', color: '#B45309' },
              { key: 'Unpaid', label: 'Unpaid', color: '#DC2626' },
            ] as Array<{ key: PaymentFilter; label: string; color: string }>
          ).map((f) => {
            const active = filter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={[
                  styles.filterChip,
                  active ? styles.chipActive : styles.chipIdle,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? '#FFFFFF' : f.color },
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Payments Found"
            description="No payment transactions match the selected filter."
          />
        ) : (
          filtered.map((tx) => {
            const isPaid = tx.status === 'Paid';
            const isPending = tx.status === 'Pending';
            return (
              <View key={tx.id} style={styles.txCard}>
                <View style={styles.txTop}>
                  <Text style={styles.txTitle}>{tx.title}</Text>
                  <View
                    style={[
                      styles.txBadge,
                      isPaid
                        ? styles.paidBg
                        : isPending
                        ? styles.pendBg
                        : styles.unpaidBg,
                    ]}
                  >
                    <Text
                      style={[
                        styles.txBadgeText,
                        isPaid
                          ? styles.paidText
                          : isPending
                          ? styles.pendText
                          : styles.unpaidText,
                      ]}
                    >
                      {tx.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.txMeta}>{tx.meta}</Text>
              </View>
            );
          })
        )}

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
    paddingBottom: 120,
    gap: 11,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 8,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAECEF',
    padding: 9,
    gap: 2,
  },
  kpiVal: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
  },
  kpiLbl: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 10.5,
    color: '#6B7280',
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 6,
  },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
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
    fontSize: 11,
  },
  txCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 4,
  },
  txTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  txTitle: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#111827',
  },
  txBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  paidBg: { backgroundColor: '#ECFDF5' },
  paidText: { color: '#059669' },
  pendBg: { backgroundColor: '#FFF7ED' },
  pendText: { color: '#B45309' },
  unpaidBg: { backgroundColor: '#FEF2F2' },
  unpaidText: { color: '#DC2626' },
  txBadgeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
  },
  txMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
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
    marginTop: 4,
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
  pageNumActive: { color: '#FFFFFF' },
  pageNumIdle: { color: '#5A6270' },
});
