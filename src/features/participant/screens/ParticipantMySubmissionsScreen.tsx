import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Archive } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantSubmissionsQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantMySubmissionsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: submissions = [], isLoading } =
    useParticipantSubmissionsQuery();

  const handleOpenSubmission = (id: string, status: string) => {
    if (status === 'Winner') {
      navigation.navigate('ParticipantEvaluationResult', { submissionId: id });
    } else {
      navigation.navigate('ParticipantEditSubmission', { submissionId: id });
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="My Submissions"
        showBack={navigation.canGoBack()}
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Submitted Solutions</Text>

        {isLoading ? (
          <View style={styles.skeletonCard}>
            <View style={[styles.skelLine, { width: 120, height: 14 }]} />
            <View style={[styles.skelLine, { width: '85%', height: 20 }]} />
            <View style={[styles.skelLine, { width: '65%', height: 14 }]} />
          </View>
        ) : submissions.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Archive size={22} color="#7E5DF6" />
            </View>
            <Text style={styles.emptyTitle}>No Archived Submissions</Text>
            <Text style={styles.emptyDesc}>
              Past closed challenge submissions will appear here.
            </Text>
          </View>
        ) : (
          submissions.map((item) => {
            const isWinner = item.status === 'Winner';
            const isRejected = item.status === 'Rejected';
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                onPress={() => handleOpenSubmission(item.id, item.status)}
                style={styles.card}
              >
                <View style={styles.cardTop}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <View
                    style={[
                      styles.badge,
                      isWinner
                        ? styles.badgeWinner
                        : isRejected
                        ? styles.badgeRejected
                        : styles.badgeSubmitted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isWinner
                          ? styles.textWinner
                          : isRejected
                          ? styles.textRejected
                          : styles.textSubmitted,
                      ]}
                    >
                      {isWinner
                        ? 'Winner'
                        : isRejected
                        ? 'Needs Revision'
                        : 'Submitted'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.subtitleText}>{item.subtitle}</Text>
              </TouchableOpacity>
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
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 16,
    color: '#000000',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeSubmitted: {
    backgroundColor: '#EBE5F7',
  },
  badgeWinner: {
    backgroundColor: '#7E5DF6',
  },
  badgeRejected: {
    backgroundColor: 'rgba(255,5,0,0.12)',
  },
  badgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  textSubmitted: {
    color: '#7E5DF6',
  },
  textWinner: {
    color: '#FFFFFF',
  },
  textRejected: {
    color: '#FF0500',
  },
  subtitleText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  skeletonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 12,
  },
  skelLine: {
    backgroundColor: '#F2F4F8',
    borderRadius: 9999,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 24,
    paddingVertical: 28,
    alignItems: 'center',
    gap: 10,
  },
  emptyIconWrap: {
    backgroundColor: '#EBE5F7',
    padding: 14,
    borderRadius: 9999,
  },
  emptyTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
    textAlign: 'center',
  },
  emptyDesc: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    color: '#5A6270',
    textAlign: 'center',
  },
});
