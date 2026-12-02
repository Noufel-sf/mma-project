import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  useAdminDecideChallengeMutation,
  useAdminModerationQueueQuery,
} from '@/hooks/queries/useAdminQueries';
import { RootStackParamList } from '@/navigation/types';

type ReviewRouteProp = RouteProp<
  RootStackParamList,
  'AdminChallengeReviewDetails'
>;

export const AdminChallengeReviewDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ReviewRouteProp>();
  const challengeId = route.params?.challengeId ?? '';
  const { data: queue = [] } = useAdminModerationQueueQuery('ALL');
  const item = queue.find((c) => c.id === challengeId);

  const decideMutation = useAdminDecideChallengeMutation();
  const [note, setNote] = useState('');

  const handleDecision = async (decision: 'approve' | 'changes' | 'reject') => {
    if (!challengeId) return;
    try {
      await decideMutation.mutateAsync({ id: challengeId, decision, note });
      const labels = {
        approve: 'Approved & Published',
        changes: 'Requested Changes',
        reject: 'Rejected',
      };
      Alert.alert(labels[decision], `${item?.title ?? 'Challenge'} updated.`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert(
        'Review Failed',
        err instanceof Error ? err.message : 'Unable to submit review decision.'
      );
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Review Challenge"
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
          <View style={styles.card}>
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>{item?.status ?? 'Pending Review'}</Text>
            </View>
            <Text style={styles.titleText}>
              {item?.title ?? 'Challenge'}
            </Text>
            <View style={{ gap: 2 }}>
              <Text style={styles.metaText}>
                {item?.providerAndFee ?? ''}
              </Text>
              <Text style={styles.metaText}>
                Reward: {item?.rewardAmount ?? 'TBD'}
              </Text>
            </View>
            <Text style={styles.complianceText}>
              {item?.complianceNote ?? ''}
            </Text>
          </View>

          <TextField
            value={note}
            onChangeText={setNote}
            placeholder="Moderation note or rejection reason..."
          />

          <Button
            title="Approve & Publish"
            onPress={() => handleDecision('approve')}
            loading={decideMutation.isPending}
            fullWidth
            size="lg"
          />

          <View style={styles.actionsRow}>
            <Button
              title="Request Changes"
              variant="outline"
              onPress={() => handleDecision('changes')}
              style={{ flex: 1.15 }}
            />
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleDecision('reject')}
              style={styles.rejectBtn}
            >
              <Text style={styles.rejectText}>Reject</Text>
            </TouchableOpacity>
          </View>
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
    paddingBottom: 110,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  pendingBadge: {
    alignSelf: 'flex-start',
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
  titleText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
  },
  metaText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13,
    color: '#5A6270',
  },
  complianceText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#16A34A',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  rejectBtn: {
    flex: 1,
    height: 55,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF0500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 16,
    color: '#FF0500',
  },
});
