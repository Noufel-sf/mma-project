import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import {
  useProviderReportsQuery,
  useSubmitProviderReportMutation,
} from '@/hooks/queries/useProviderQueries';
import { ProviderReportItem } from '@/services/api/providerService';

const CATEGORIES: ProviderReportItem['category'][] = [
  'Plagiarism',
  'Misconduct',
  'Payment Issue',
  'Bug',
];

export const ProviderReportComplaintScreen: React.FC = () => {
  const { data: reports = [] } = useProviderReportsQuery();
  const submitReportMutation = useSubmitProviderReportMutation();

  const [category, setCategory] =
    useState<ProviderReportItem['category']>('Plagiarism');
  const [targetReference, setTargetReference] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = async () => {
    if (!targetReference.trim() || !details.trim()) {
      Alert.alert('Missing Details', 'Please fill target reference and details.');
      return;
    }
    await submitReportMutation.mutateAsync({
      category,
      targetReference,
      details,
      attachmentName: 'plagiarism_diff_442.pdf',
    });
    Alert.alert('Report Sent', 'Your report is now in the Admin Reports Queue.');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Report & Complaint" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Submit Report Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Report to Administration</Text>
            <Text style={styles.cardSubtitle}>
              Flag plagiarism, solver misconduct, or billing issues directly to Point 43 Admins.
            </Text>

            <View style={styles.pillsWrap}>
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setCategory(item)}
                    style={[
                      styles.pill,
                      active ? styles.pillActive : styles.pillIdle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        active ? styles.pillTextActive : styles.pillTextIdle,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Target / Reference</Text>
              <TextInput
                value={targetReference}
                onChangeText={setTargetReference}
                style={styles.inputField}
              />
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Complaint Details</Text>
              <TextInput
                value={details}
                onChangeText={setDetails}
                multiline
                style={styles.inputField}
              />
            </View>

            <View style={styles.attachmentRow}>
              <Text style={styles.attachmentText}>
                Attachment: plagiarism_diff_442.pdf
              </Text>
              <View style={styles.attachedBadge}>
                <Text style={styles.attachedBadgeText}>Attached</Text>
              </View>
            </View>

            <Button
              title="Submit Report to Admin"
              onPress={handleSubmit}
              loading={submitReportMutation.isPending}
              fullWidth
              size="lg"
            />
          </View>

          {/* Submitted Reports Card */}
          <View style={styles.submittedCard}>
            <View style={styles.submittedHeader}>
              <Text style={styles.submittedTitle}>
                Sent to Administration ({reports.length})
              </Text>
              <View style={styles.underReviewBadge}>
                <Text style={styles.underReviewText}>Under Review</Text>
              </View>
            </View>
            {reports.map((rep) => (
              <View key={rep.id} style={styles.reportLineBlock}>
                <Text style={styles.reportLine}>
                  {rep.code} · {rep.details}
                </Text>
                <Text style={styles.reportLine}>
                  Visible in Admin Reports Queue · {rep.sentAgo}
                </Text>
              </View>
            ))}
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
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  cardTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 15,
    color: '#111827',
  },
  cardSubtitle: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#6B7280',
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillActive: {
    backgroundColor: '#7E5DF6',
    borderColor: '#7E5DF6',
  },
  pillIdle: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAECEF',
  },
  pillText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
  },
  pillTextActive: {
    color: '#FFFFFF',
  },
  pillTextIdle: {
    color: '#374151',
  },
  inputBox: {
    backgroundColor: '#FAF8FF',
    borderWidth: 1,
    borderColor: '#EAECEF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 3,
  },
  inputLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11,
    color: '#5E38F4',
  },
  inputField: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 12.5,
    color: '#111827',
    padding: 0,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAECEF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  attachmentText: {
    fontFamily: 'Cairo-Medium',
    fontWeight: '600',
    fontSize: 11.5,
    color: '#374151',
  },
  attachedBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 999,
  },
  attachedBadgeText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#059669',
  },
  submittedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAECEF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  submittedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  submittedTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 14,
    color: '#111827',
  },
  underReviewBadge: {
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 999,
  },
  underReviewText: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#B45309',
  },
  reportLineBlock: {
    gap: 2,
  },
  reportLine: {
    fontFamily: 'Cairo-Regular',
    fontSize: 11.5,
    color: '#6B7280',
  },
});
