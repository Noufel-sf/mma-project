import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useProviderSubmissionsQuery,
  useSelectWinnersMutation,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type WinnerRouteProp = RouteProp<RootStackParamList, 'ProviderWinnerSelection'>;

export const ProviderWinnerSelectionScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<WinnerRouteProp>();
  const selectedChallengeId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedChallengeId;

  const { data: submissions = [] } = useProviderSubmissionsQuery(challengeId);
  const selectWinnersMutation = useSelectWinnersMutation();
  const [selectedIds, setSelectedIds] = useState<string[]>(['sub-1', 'sub-2']);

  const toggleCandidate = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = async () => {
    await selectWinnersMutation.mutateAsync({
      challengeId,
      winnerSubmissionIds: selectedIds,
    });
    Alert.alert(
      'Winners Published',
      'Participants have been notified and certificates unlocked.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const rankLabels = [
    '#1 Winner (250,000 DZD)',
    '#2 Runner-Up (Internship)',
    '#3 Finalist',
  ];

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Winner Selection" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageHeading}>Select Challenge Winners</Text>

        {submissions.slice(0, 3).map((item, idx) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => toggleCandidate(item.id)}
              style={[
                styles.candidateCard,
                isSelected ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <View style={styles.candidateTop}>
                <Text
                  style={[
                    styles.rankLabel,
                    isSelected ? styles.rankActive : styles.rankIdle,
                  ]}
                >
                  {rankLabels[idx] ?? `#${idx + 1} Finalist`}
                </Text>
                <Text style={styles.scoreLabel}>
                  {item.score ?? 84} / 100 · {item.categoryTag}
                </Text>
              </View>
              <Text style={styles.teamName}>{item.teamName}</Text>
            </TouchableOpacity>
          );
        })}

        {/* Inline Modal/Confirmation Card matching Figma */}
        <View style={styles.confirmModal}>
          <Text style={styles.confirmTitle}>Confirm Final Winners?</Text>
          <Text style={styles.confirmBody}>
            Publishing winners notifies all participants, unlocks certificates, and locks evaluation scores.
          </Text>

          <View style={styles.modalActions}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.goBack()}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleConfirm}
              style={styles.confirmBtn}
            >
              <Text style={styles.confirmBtnText}>Confirm Winners</Text>
            </TouchableOpacity>
          </View>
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
  pageHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 22,
    color: '#000000',
  },
  candidateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    gap: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: '#7E5DF6',
  },
  cardDefault: {
    borderWidth: 1,
    borderColor: '#E8EFF3',
  },
  candidateTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  rankLabel: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  rankActive: {
    color: '#7E5DF6',
  },
  rankIdle: {
    color: '#5A6270',
  },
  scoreLabel: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13,
    color: '#000000',
  },
  teamName: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  confirmModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 22,
    paddingVertical: 24,
    alignItems: 'center',
    gap: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.04,
    shadowRadius: 13,
    elevation: 3,
  },
  confirmTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#000000',
    textAlign: 'center',
  },
  confirmBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E8EFF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#000000',
  },
  confirmBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#FFFFFF',
  },
});
