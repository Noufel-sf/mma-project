import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useProviderSubmissionsQuery } from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedSubmissionId } from '@/store/slices/challengesSlice';

type SubmissionsRouteProp = RouteProp<
  RootStackParamList,
  'ProviderSubmissionsList'
>;

export const ProviderSubmissionsListScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<SubmissionsRouteProp>();
  const dispatch = useAppDispatch();
  const selectedChallengeId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedChallengeId;

  const [search, setSearch] = useState('');
  const { data: submissions = [] } = useProviderSubmissionsQuery(challengeId);

  const filtered = submissions.filter(
    (s) =>
      !search.trim() ||
      s.teamName.toLowerCase().includes(search.trim().toLowerCase()) ||
      s.projectTitle.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleEvaluate = (submissionId: string) => {
    dispatch(setSelectedSubmissionId(submissionId));
    navigation.navigate('ProviderSubmissionEvaluation', { submissionId });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Submissions List" showBack={navigation.canGoBack()} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchBox}>
          <Search size={18} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search submissions by team or solver..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
          <SlidersHorizontal size={18} color="#7E5DF6" />
        </View>

        <Text style={styles.sectionHeading}>
          Received Solutions ({filtered.length})
        </Text>

        {filtered.length === 0 ? (
          <EmptyState
            title="No Submissions Yet"
            description="No participant solutions have been submitted for this challenge yet."
          />
        ) : (
          filtered.map((item) => {
            const isScored = item.status === 'Scored';
            const isReview = item.status === 'Review';

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.teamName} numberOfLines={1}>
                    {item.teamName}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      isScored
                        ? styles.badgeScored
                        : isReview
                        ? styles.badgeReview
                        : styles.badgeSubmitted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isScored
                          ? styles.textScored
                          : isReview
                          ? styles.textReview
                          : styles.textSubmitted,
                      ]}
                    >
                      {isScored ? 'Scored' : isReview ? 'Under Review' : 'Submitted'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.summaryText}>{item.summaryText}</Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleEvaluate(item.id)}
                  style={styles.ghostButton}
                >
                  <Text style={styles.ghostButtonText}>Evaluate Solution</Text>
                </TouchableOpacity>
              </View>
            );
          })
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
    paddingBottom: 120,
    gap: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E3E4',
    borderRadius: 24,
    height: 54,
    paddingHorizontal: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.04,
    shadowRadius: 13,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  sectionHeading: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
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
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  teamName: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeScored: {
    backgroundColor: 'rgba(22,163,74,0.14)',
  },
  badgeReview: {
    backgroundColor: 'rgba(181,203,252,0.4)',
  },
  badgeSubmitted: {
    backgroundColor: '#EBE5F7',
  },
  badgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  textScored: {
    color: '#16A34A',
  },
  textReview: {
    color: '#000000',
  },
  textSubmitted: {
    color: '#7E5DF6',
  },
  summaryText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  ghostButton: {
    height: 40,
    borderRadius: 24,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  ghostButtonText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14.5,
    color: '#7E5DF6',
  },
});
