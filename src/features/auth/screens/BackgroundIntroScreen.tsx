import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';

type Props = NativeStackScreenProps<RootStackParamList, 'BackgroundIntro'>;

export const BackgroundIntroScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="w-[290px] h-[290px] items-center justify-center mb-5">
            <Image
              source={require('@/assets/images/background-info-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[24px] font-bold text-black text-center mb-3">
            Your Professional Background
          </Text>

          <Text className="text-[16px] font-medium text-[#6B7280] text-center leading-[24px] mb-8 px-2">
            Build your professional profile by sharing your educational background, current status, skills, and areas of interest. This information helps us personalize your experience, suggest relevant challenges, identify collaboration opportunities, and connect you with individuals and teams working toward similar goals.
          </Text>

          <View className="flex-row items-center justify-center gap-[20px] mb-5">
            <Button
              title="return"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ width: 126 }}
            />
            <Button
              title="next"
              onPress={() => navigation.navigate('StatusField')}
              variant="primary"
              style={{ width: 116 }}
            />
          </View>

          <PaginationDots total={7} activeIndex={3} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
