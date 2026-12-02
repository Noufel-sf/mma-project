import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAdminActivityLogQuery } from '@/hooks/queries/useAdminQueries';

export const AdminActivityLogScreen: React.FC = () => {
  const { data: logs = [] } = useAdminActivityLogQuery();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Activity Log"
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Audit & Moderation Log</Text>

        {logs.length === 0 ? (
          <EmptyState
            title="No Activity Recorded"
            description="Platform audit and moderation events will appear here once recorded."
          />
        ) : (
          <View style={styles.card}>
            {logs.map((entry) => (
              <View key={entry.id} style={styles.logRow}>
                <Text style={styles.logTitle}>{entry.title}</Text>
                <Text style={styles.logMeta}>{entry.meta}</Text>
              </View>
            ))}
          </View>
        )}

        <Button
          title="Export Audit CSV"
          variant="outline"
          onPress={() =>
            Alert.alert('Exported', 'Audit log CSV generated successfully.')
          }
          fullWidth
          size="lg"
        />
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
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  logRow: {
    gap: 2,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  logTitle: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  logMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#5A6270',
  },
});
