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
import { useParticipantParticipationsQuery } from '@/hooks/queries/useParticipantQueries';
import { RootStackParamList } from '@/navigation/types';

export const ParticipantMyParticipationsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: participations = [] } = useParticipantParticipationsQuery();

  const handleCardAction = (cta: string, challengeId: string) => {
    if (cta === 'Submit Work') {
      navigation.navigate('ParticipantSubmitSolution', { challengeId });
    } else if (cta === 'View Result') {
      navigation.navigate('ParticipantEvaluationResult', {});
    } else {
      navigation.navigate('Main', { screen: 'About' });
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="My Participations"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Joined Challenges ({participations.length})
        </Text>

        {participations.length === 0 ? (
          <EmptyState
            title="No Joined Challenges"
            description="You haven't joined any challenges yet. Explore open challenges to get started."
            actionLabel="Browse Challenges"
            onAction={() => navigation.navigate('Main', { screen: 'Feed' })}
          />
        ) : (
          participations.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => handleCardAction(item.cta, item.challengeId)}
              style={styles.card}
            >
              <View style={styles.metaRow}>
                <View style={styles.catBadge}>
                  <Text style={styles.catText}>{item.category}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'Closed' ? styles.closedBg : styles.pubBg,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'Closed' ? styles.closedText : styles.pubText,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.titleText}>{item.title}</Text>
              <Text style={styles.metaText}>{item.meta}</Text>

              <View style={styles.footerRow}>
                <Text style={styles.rewardStatus}>{item.rewardStatus}</Text>
                <View style={styles.ctaPill}>
                  <Text style={styles.ctaPillText}>{item.cta}</Text>
                </View>
              </View>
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
    padding: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  catBadge: {
    backgroundColor: '#EBE5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  catText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#7E5DF6',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pubBg: {
    backgroundColor: 'rgba(22,163,74,0.14)',
  },
  closedBg: {
    backgroundColor: '#F3F4F6',
  },
  statusText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
  },
  pubText: {
    color: '#16A34A',
  },
  closedText: {
    color: '#5A6270',
  },
  titleText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  metaText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 13,
    color: '#5A6270',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rewardStatus: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#7E5DF6',
  },
  ctaPill: {
    backgroundColor: '#7E5DF6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  ctaPillText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#FFFFFF',
  },
});
