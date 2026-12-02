import React from 'react';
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
import { useAdminModerationQueueQuery } from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';

export const AdminChallengeModerationQueueScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: queue = [] } = useAdminModerationQueueQuery();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Moderation Queue"
        bellRoute="AdminNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Waiting for Approval ({queue.length})</Text>

        {queue.length === 0 ? (
          <EmptyState
            title="Moderation Queue Clear"
            description="There are no challenges waiting for admin approval right now."
          />
        ) : (
          queue.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.topRow}>
                <Text style={styles.titleText} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={styles.pendingBadge}>
                  <Text style={styles.pendingText}>{item.status}</Text>
                </View>
              </View>

              <View style={{ gap: 2 }}>
                <Text style={styles.metaText}>{item.providerAndFee}</Text>
                <Text style={styles.metaText}>{item.submittedAgo}</Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('AdminChallengeReviewDetails', {
                    challengeId: item.id,
                  })
                }
                style={styles.reviewBtn}
              >
                <Text style={styles.reviewBtnText}>Review Challenge</Text>
              </TouchableOpacity>
            </View>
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
    gap: 16,
  },
  heading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#0F172A',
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
  titleText: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  pendingBadge: {
    backgroundColor: 'rgba(181,203,252,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pendingText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#000000',
  },
  metaText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  reviewBtn: {
    height: 42,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  reviewBtnText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 16,
    color: '#FFFFFF',
  },
});
