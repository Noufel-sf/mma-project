import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { RootStackParamList } from '@/navigation/types';

type ResultRouteProp = RouteProp<RootStackParamList, 'ProviderPaymentResult'>;

export const ProviderPaymentResultScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<ResultRouteProp>();
  const receiptCode = route.params?.receiptCode ?? '#TX-98412';

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Payment Result" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success State Card */}
        <View style={styles.successCard}>
          <View style={styles.successBadge}>
            <Text style={styles.successBadgeText}>PAYMENT SUCCESSFUL</Text>
          </View>
          <Text style={styles.amountText}>15,000 DZD Paid</Text>
          <Text style={styles.receiptText}>
            Receipt {receiptCode} · Challenge sent to Admin Moderation Queue.
          </Text>
        </View>

        {/* Pending State Card */}
        <View style={styles.infoCard}>
          <View style={styles.pendingBadge}>
            <Text style={styles.pendingBadgeText}>
              STATE: PENDING BANK CONFIRMATION
            </Text>
          </View>
          <Text style={styles.cardBody}>
            We are verifying your 3D-Secure authorization. This usually takes under 2 minutes.
          </Text>
        </View>

        {/* Failed State Card */}
        <View style={styles.failedCard}>
          <Text style={styles.failedLabel}>STATE: PAYMENT FAILED</Text>
          <Text style={styles.failedBody}>
            Card declined by issuer. No amount was charged. Retry or switch payment method.
          </Text>
        </View>

        <Button
          title="Return to Provider Dashboard"
          onPress={() => navigation.navigate('Main', { screen: 'Feed' })}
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
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 20,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  successBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  successBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 12,
    color: '#16A34A',
  },
  amountText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 24,
    color: '#000000',
  },
  receiptText: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 16,
    gap: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  pendingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(181,203,252,0.45)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  pendingBadgeText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#000000',
  },
  cardBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
  },
  failedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FF0500',
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  failedLabel: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#FF0500',
  },
  failedBody: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#000000',
  },
});
