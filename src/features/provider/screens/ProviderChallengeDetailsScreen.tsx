import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Award,
  CheckCircle2,
  CreditCard,
  Edit3,
  Eye,
  FileText,
  Gift,
  SlidersHorizontal,
} from 'lucide-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useProviderChallengeDetailQuery } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type DetailsRouteProp = RouteProp<RootStackParamList, 'ProviderChallengeDetails'>;

export const ProviderChallengeDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<DetailsRouteProp>();
  const selectedId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedId;

  const { data: challenge } = useProviderChallengeDetailQuery(challengeId);

  const actions: Array<{
    label: string;
    renderIcon: () => React.ReactNode;
    onPress: () => void;
  }> = [
    {
      label: 'Edit Challenge',
      renderIcon: () => <Edit3 size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderEditChallenge', { challengeId }),
    },
    {
      label: 'Challenge Preview',
      renderIcon: () => <Eye size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderChallengePreview', { challengeId }),
    },
    {
      label: 'Manage Challenge',
      renderIcon: () => <SlidersHorizontal size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderChallengeManagement', { challengeId }),
    },
    {
      label: 'Publish & Pay',
      renderIcon: () => <CreditCard size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderChallengePayment', { challengeId }),
    },
    {
      label: 'Payment Result',
      renderIcon: () => <CheckCircle2 size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderPaymentResult', { challengeId }),
    },
    {
      label: `Submissions (${challenge?.submissionsCount ?? 19})`,
      renderIcon: () => <FileText size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderSubmissionsList', { challengeId }),
    },
    {
      label: 'Winner Selection',
      renderIcon: () => <Award size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderWinnerSelection', { challengeId }),
    },
    {
      label: 'Rewards Setup',
      renderIcon: () => <Gift size={18} color="#7E5DF6" />,
      onPress: () =>
        navigation.navigate('ProviderRewardsManagement', { challengeId }),
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Challenge Details" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Selected Challenge Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTopRow}>
            <Text style={styles.categoryText}>
              {challenge?.category ?? 'AI & Robotics'}
            </Text>
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingBadgeText}>
                {challenge?.status === 'Pending'
                  ? 'Pending Review'
                  : challenge?.status ?? 'Pending Review'}
              </Text>
            </View>
          </View>

          <Text style={styles.titleText}>
            {challenge?.title ?? 'Autonomous Drone Delivery Routing'}
          </Text>

          <Text style={styles.descText}>
            {challenge?.description ??
              'Build an autonomous multi-stop routing model for urban delivery drones.'}
          </Text>

          <View style={styles.statsStrip}>
            <View style={styles.statCell}>
              <Text style={styles.statVal}>{challenge?.teamsCount ?? 34}</Text>
              <Text style={styles.statLbl}>Teams</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCell}>
              <Text style={styles.statVal}>
                {challenge?.submissionsCount ?? 19}
              </Text>
              <Text style={styles.statLbl}>Solutions</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCell}>
              <Text style={styles.statVal}>
                {(challenge?.feePaidDzd ?? 15000).toLocaleString()} DZD
              </Text>
              <Text style={styles.statLbl}>Fee Paid</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Challenge Workspace Actions</Text>

        {/* 2x4 Workspace Action Grid */}
        <View style={styles.actionGrid}>
          {actions.map((action) => (
            <TouchableOpacity
              key={action.label}
              activeOpacity={0.85}
              onPress={action.onPress}
              style={styles.actionCard}
            >
              <View style={styles.actionIconWrap}>
                {action.renderIcon()}
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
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
    paddingBottom: 110,
    gap: 16,
  },
  summaryCard: {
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
  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  pendingBadge: {
    backgroundColor: 'rgba(181,203,252,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pendingBadgeText: {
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
  descText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13.5,
    color: '#5A6270',
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginTop: 4,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#000000',
  },
  statLbl: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#5A6270',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E8EFF3',
  },
  sectionTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 14,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
  },
  actionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#111827',
  },
});
