import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import {
  usePayChallengeFeeMutation,
  useProviderChallengeDetailQuery,
} from '@/hooks/queries/useProviderQueries';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

type PaymentRouteProp = RouteProp<RootStackParamList, 'ProviderChallengePayment'>;

export const ProviderChallengePaymentScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<PaymentRouteProp>();
  const selectedId = useAppSelector(
    (s) => s.challenges.selectedProviderChallengeId
  );
  const challengeId = route.params?.challengeId ?? selectedId;

  const { data: challenge } = useProviderChallengeDetailQuery(challengeId);
  const payMutation = usePayChallengeFeeMutation();

  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4821');
  const [expiryCvv, setExpiryCvv] = useState('');

  const handlePay = async () => {
    const result = await payMutation.mutateAsync({
      challengeId,
      cardNumberMasked: cardNumber,
      expiryCvv: expiryCvv || '12/28 · 412',
      amountDzd: 15000,
    });
    navigation.navigate('ProviderPaymentResult', {
      challengeId,
      receiptCode: result.receiptCode,
      status: result.status,
    });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Publish & Pay" />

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
            <Text style={styles.cardTitle}>Publication Fee Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Challenge</Text>
              <Text style={styles.summaryValue} numberOfLines={1}>
                {challenge?.title ?? 'Water Leak Telemetry Sensor'}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Publication Tier</Text>
              <Text style={styles.summaryValue}>Standard Featured Listing</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Moderation & Hosting Fee</Text>
              <Text style={styles.feeHighlight}>15,000 DZD</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Payment Status</Text>
              <Text style={styles.summaryValue}>Awaiting Payment</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardSubtitle}>
              Payment Method (CIB / Edahabia / Card)
            </Text>
            <TextField
              value={cardNumber}
              onChangeText={setCardNumber}
              placeholder="•••• •••• •••• 4821"
            />
            <TextField
              value={expiryCvv}
              onChangeText={setExpiryCvv}
              placeholder="MM / YY  ·  CVV"
            />
          </View>

          <Button
            title="Pay 15,000 DZD & Publish"
            onPress={handlePay}
            loading={payMutation.isPending}
            fullWidth
            size="lg"
          />

          <Button
            title="Save Invoice as Draft"
            variant="outline"
            onPress={() => navigation.goBack()}
            fullWidth
            size="lg"
          />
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
  cardTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 18,
    color: '#000000',
  },
  cardSubtitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15.5,
    color: '#000000',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  summaryLabel: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13.5,
    color: '#5A6270',
  },
  summaryValue: {
    flex: 1,
    textAlign: 'right',
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 13.5,
    color: '#000000',
  },
  feeHighlight: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#7E5DF6',
  },
});
