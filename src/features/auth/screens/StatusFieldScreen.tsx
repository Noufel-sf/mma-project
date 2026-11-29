import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { OptionCard } from '@/components/ui/OptionCard';
import { useAppDispatch } from '@/store/hooks';
import { updateSignupDraft } from '@/store/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'StatusField'>;

const professionalStatuses = [
  'High School Student',
  'University Student',
  "Bachelor's Degree",
  "Master's Degree",
  'PhD',
  'Graduate',
  'Self-Taught',
];

const fieldsOfStudy = [
  'Computer Science',
  'Medicine',
  'Engineering',
  'Business',
  'Science',
  'comptabilité',
];

export const StatusFieldScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [selectedStatus, setSelectedStatus] = useState('High School Student');
  const [otherStatus, setOtherStatus] = useState('');
  const [selectedField, setSelectedField] = useState('Computer Science');
  const [otherField, setOtherField] = useState('');

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full gap-[16px]">
          <Text className="text-[20px] font-bold text-black">
            A. Professional Status
          </Text>

          <View className="flex-row flex-wrap justify-between gap-y-[8px]">
            {professionalStatuses.map((status) => (
              <OptionCard
                key={status}
                label={status}
                selected={selectedStatus === status}
                onPress={() => setSelectedStatus(status)}
                style={{ width: '48.8%' }}
              />
            ))}
          </View>

          <View
            className="w-full bg-white rounded-[20px] px-[13px] justify-center"
            style={{ height: 46, borderWidth: 1, borderColor: '#9CA3AF' }}
          >
            <TextInput
              placeholder="Other"
              placeholderTextColor="#9CA3AF"
              value={otherStatus}
              onChangeText={setOtherStatus}
              className="text-[14px] font-semibold text-black py-0"
            />
          </View>

          <Text className="text-[20px] font-bold text-black mt-2">
            B. Field of Study
          </Text>

          <View className="flex-row flex-wrap justify-between gap-y-[8px]">
            {fieldsOfStudy.map((field) => (
              <OptionCard
                key={field}
                label={field}
                selected={selectedField === field}
                onPress={() => setSelectedField(field)}
                style={{ width: '48.8%' }}
              />
            ))}
          </View>

          <View
            className="w-full bg-white rounded-[20px] px-[13px] justify-center"
            style={{ height: 46, borderWidth: 1, borderColor: '#9CA3AF' }}
          >
            <TextInput
              placeholder="Other"
              placeholderTextColor="#9CA3AF"
              value={otherField}
              onChangeText={setOtherField}
              className="text-[14px] font-semibold text-black py-0"
            />
          </View>
        </View>

        <View className="items-center gap-[12px] mt-7">
          <View className="flex-row items-center justify-center gap-[20px]">
            <Button
              title="return"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ width: 126 }}
            />
            <Button
              title="next"
              onPress={() => {
                dispatch(
                  updateSignupDraft({
                    professionalStatus: otherStatus.trim() || selectedStatus,
                    fieldOfStudy: otherField.trim() || selectedField,
                  })
                );
                navigation.navigate('ProfessionalBackground');
              }}
              variant="primary"
              style={{ width: 116 }}
            />
          </View>

          <PaginationDots total={7} activeIndex={4} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
