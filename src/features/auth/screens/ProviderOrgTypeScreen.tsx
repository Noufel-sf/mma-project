import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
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

type Props = NativeStackScreenProps<RootStackParamList, 'ProviderOrgType'>;

const orgTypeOptions = [
  'Company',
  'Startup',
  'Educational Institution',
  'Research Institution',
  'Healthcare Organization',
  'Individual / Independent Challenge Owner',
];

export const ProviderOrgTypeScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [selectedOrgType, setSelectedOrgType] = useState('Company');

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="w-[240px] h-[240px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/background-info-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[28px] font-bold text-black text-center mb-4">
            Organization Type Options
          </Text>

          <View className="w-full gap-[8px]">
            {orgTypeOptions.map((option) => (
              <OptionCard
                key={option}
                label={option}
                selected={selectedOrgType === option}
                onPress={() => setSelectedOrgType(option)}
              />
            ))}
          </View>

          <View className="flex-row items-center justify-center gap-[20px] mt-6 mb-4">
            <Button
              title="return"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ width: 126 }}
            />
            <Button
              title="next"
              onPress={() => {
                dispatch(updateSignupDraft({ organizationType: selectedOrgType }));
                navigation.navigate('ProviderAdditionalInfo');
              }}
              variant="primary"
              style={{ width: 116 }}
            />
          </View>

          <PaginationDots total={6} activeIndex={3} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
