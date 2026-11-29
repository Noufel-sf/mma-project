import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { useAppSelector } from '@/store/hooks';

type Props = NativeStackScreenProps<RootStackParamList, 'SignupSuccess'>;

export const SignupSuccessScreen: React.FC<Props> = ({ navigation }) => {
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const isProvider = selectedRole === 'provider';

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="topLeft" />

      {/* Subtle .43 watermark from Figma */}
      <View
        pointerEvents="none"
        style={{ position: 'absolute', bottom: 40, right: 16, opacity: 0.1 }}
      >
        <Text style={{ fontSize: 130, fontWeight: '700', color: '#000000' }}>
          <Text style={{ color: '#7E5DF6' }}>.</Text>43
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 30, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center gap-[26px]">
          <Logo size="lg" showSlogan showNumber={false} />

          <Text className="text-[30px] font-bold text-black text-center px-2">
            Your Account Has Been Created Successfully
          </Text>

          <Text className="text-[16px] font-medium text-[#6B7280] text-center leading-[24px] px-2">
            {isProvider
              ? 'Welcome to Point 43! Your organization is now registered. You can start setting up your profile and preparing challenges to connect with talented problem solvers.'
              : "Welcome to Point 43! You're one step closer to turning your skills into impactful solutions. Explore exciting challenges, connect with others, and start your journey!"}
          </Text>

          <View className="items-center gap-[14px] mt-2">
            <Button
              title={isProvider ? 'Continue to Dashboard' : 'Explore Challenges'}
              onPress={() => navigation.replace('Main', { screen: 'Feed' })}
              variant="primary"
              size="lg"
              style={{ paddingHorizontal: 40 }}
            />

            <PaginationDots
              total={isProvider ? 6 : 7}
              activeIndex={isProvider ? 5 : 6}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
