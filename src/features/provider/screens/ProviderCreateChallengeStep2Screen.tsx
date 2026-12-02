import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { File, UploadCloud } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { TextField } from '@/components/ui/TextField';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateProviderDraft } from '@/store/slices/challengesSlice';

export const ProviderCreateChallengeStep2Screen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.challenges.providerDraft);

  const [requirements, setRequirements] = useState(
    draft.requirements ||
      'Submit source repository, firmware telemetry diagram, and latency benchmark CSV.'
  );
  const [startDate, setStartDate] = useState(draft.startDate || 'Dec 01, 2026');
  const [endDate, setEndDate] = useState(draft.endDate || 'Jan 15, 2027');
  const [attachedFileName, setAttachedFileName] = useState(
    draft.attachedFileName || 'drone_routes_dataset.zip'
  );
  const [attachedFileSize, setAttachedFileSize] = useState(
    draft.attachedFileSize || '12.4 MB · Ready'
  );

  const handleNext = () => {
    dispatch(
      updateProviderDraft({
        requirements,
        startDate,
        endDate,
        attachedFileName,
        attachedFileSize,
      })
    );
    navigation.navigate('ProviderCreateStep3');
  };

  const handlePickSampleFile = () => {
    setAttachedFileName('challenge_starter_pack.zip');
    setAttachedFileSize('8.2 MB · Ready');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader title="Create Challenge" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.stepRow}>
            <Text style={styles.stepLabel}>Step 2 of 4 · Scope & Files</Text>
            <PaginationDots total={4} activeIndex={1} />
          </View>

          <TextField
            label="Requirements & Deliverables"
            value={requirements}
            onChangeText={setRequirements}
            placeholder="List required deliverables and evaluation criteria..."
            tall
            multiline
          />

          <View style={styles.dateRow}>
            <View style={styles.dateCol}>
              <TextField
                label="Start Date"
                value={startDate}
                onChangeText={setStartDate}
                placeholder="Dec 01, 2026"
              />
            </View>
            <View style={styles.dateCol}>
              <TextField
                label="End Date"
                value={endDate}
                onChangeText={setEndDate}
                placeholder="Jan 15, 2027"
              />
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handlePickSampleFile}
            style={styles.dropzone}
          >
            <View style={styles.uploadIconWrap}>
              <UploadCloud size={22} color="#7E5DF6" />
            </View>
            <Text style={styles.dropzoneTitle}>
              Upload Dataset, Brief PDF or Starter Repo
            </Text>
            <Text style={styles.dropzoneSub}>
              ZIP, PDF, CSV up to 50 MB
            </Text>
          </TouchableOpacity>

          <View style={styles.fileRow}>
            <View style={styles.fileInfo}>
              <File size={18} color="#7E5DF6" />
              <View style={{ flex: 1 }}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {attachedFileName}
                </Text>
                <Text style={styles.fileMeta}>{attachedFileSize}</Text>
              </View>
            </View>
            <View style={styles.readyBadge}>
              <Text style={styles.readyText}>Ready</Text>
            </View>
          </View>

          <View style={styles.footerButtons}>
            <Button
              title="Back"
              variant="outline"
              onPress={() => navigation.goBack()}
              style={styles.halfBtn}
            />
            <Button
              title="Next: Rewards"
              onPress={handleNext}
              style={styles.halfBtn}
            />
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
    paddingBottom: 100,
    gap: 14,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  stepLabel: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#7E5DF6',
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateCol: {
    flex: 1,
  },
  dropzone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C4B5FD',
    backgroundColor: '#FAF8FF',
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 6,
  },
  uploadIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EBE5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropzoneTitle: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#111827',
    textAlign: 'center',
  },
  dropzoneSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#6B7280',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  fileInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fileName: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13.5,
    color: '#111827',
  },
  fileMeta: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
    color: '#5A6270',
  },
  readyBadge: {
    backgroundColor: 'rgba(22,163,74,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  readyText: {
    fontFamily: 'Changa-SemiBold',
    fontWeight: '700',
    fontSize: 11.5,
    color: '#16A34A',
  },
  footerButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  halfBtn: {
    flex: 1,
  },
});
