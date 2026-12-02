import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertCircle, UploadCloud } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Button } from '@/components/ui/Button';
import { ProviderHeader } from '@/components/ui/ProviderHeader';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateParticipantDraft } from '@/store/slices/challengesSlice';

export const ParticipantUploadFilesScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const files = useAppSelector((s) => s.challenges.participantDraft.attachedFiles);

  const handleAddSample = () => {
    dispatch(
      updateParticipantDraft({
        attachedFiles: files.map((f) =>
          f.isUploading ? { ...f, statusLabel: '22.1 MB · Uploaded', isUploading: false } : f
        ),
      })
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <BackgroundGlow variant="default" />
      <ProviderHeader
        title="Upload Files"
        bellRoute="ParticipantNotifications"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleAddSample}
          style={styles.dropzone}
        >
          <UploadCloud size={28} color="#7E5DF6" />
          <Text style={styles.dropzoneTitle}>Tap to upload solution files</Text>
          <Text style={styles.dropzoneSub}>
            PDF, ZIP, PPTX or GitHub archive (max 50 MB)
          </Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Attached Solution Files ({files.length})
          </Text>
          {files.map((file) => (
            <View key={file.name} style={styles.fileRow}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text
                style={[
                  styles.fileStatus,
                  file.isUploading ? styles.uploadingText : styles.uploadedText,
                ]}
              >
                {file.statusLabel}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.errorBanner}>
          <AlertCircle size={20} color="#FF0500" />
          <Text style={styles.errorText}>
            Note: Files larger than 50 MB are rejected automatically.
          </Text>
        </View>

        <Button
          title="Confirm Attachments"
          onPress={() => navigation.goBack()}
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
  dropzone: {
    backgroundColor: '#F2F4F8',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(126,93,246,0.55)',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dropzoneTitle: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 15,
    color: '#000000',
  },
  dropzoneSub: {
    fontFamily: 'Cairo-Regular',
    fontSize: 13,
    color: '#5A6270',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    padding: 18,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  cardTitle: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 17,
    color: '#000000',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  fileName: {
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 14,
    color: '#000000',
  },
  fileStatus: {
    fontFamily: 'Cairo-Regular',
    fontSize: 12,
  },
  uploadedText: {
    color: '#16A34A',
  },
  uploadingText: {
    color: '#7E5DF6',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,5,0,0.08)',
    borderWidth: 1,
    borderColor: '#FF0500',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  errorText: {
    flex: 1,
    fontFamily: 'Cairo-SemiBold',
    fontWeight: '700',
    fontSize: 13,
    color: '#FF0500',
  },
});
