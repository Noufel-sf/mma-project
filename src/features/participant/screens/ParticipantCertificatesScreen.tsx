import React from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useParticipantCertificatesQuery } from '@/hooks/queries/useParticipantQueries';

export const ParticipantCertificatesScreen: React.FC = () => {
  const { data: certificates = [] } = useParticipantCertificatesQuery();

  const handleDownload = (title: string) => {
    Alert.alert('Certificate PDF', `Downloading ${title}...`);
  };

  const handleShare = async (title: string) => {
    try {
      await Share.share({
        message: `Verified Point 43 Credential: ${title}`,
      });
    } catch {
      Alert.alert('Share Link', 'Verification link copied.');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Certificates"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Earned Certificates ({certificates.length})
        </Text>

        {certificates.length === 0 ? (
          <EmptyState
            title="No Certificates Yet"
            description="Complete challenges and earn awards to unlock verified credentials here."
          />
        ) : (
          certificates.map((cert) => (
            <View key={cert.id} style={styles.card}>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>VERIFIED CREDENTIAL</Text>
              </View>
              <Text style={styles.certTitle}>{cert.title}</Text>
              <View style={{ gap: 2 }}>
                <Text style={styles.certMeta}>{cert.issuerAndChallenge}</Text>
                <Text style={styles.certMeta}>{cert.issuedLabel}</Text>
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleDownload(cert.title)}
                  style={styles.downloadBtn}
                >
                  <Text style={styles.downloadText}>Download PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleShare(cert.title)}
                  style={styles.shareBtn}
                >
                  <Text style={styles.shareText}>Share Link</Text>
                </TouchableOpacity>
              </View>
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
    padding: 18,
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  verifiedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  verifiedText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#16A34A',
  },
  certTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  certMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  downloadBtn: {
    flex: 1.3,
    height: 44,
    borderRadius: 24,
    backgroundColor: '#7E5DF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 15,
    color: '#FFFFFF',
  },
  shareBtn: {
    flex: 1,
    height: 44,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E8EFF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14.5,
    color: '#000000',
  },
});
