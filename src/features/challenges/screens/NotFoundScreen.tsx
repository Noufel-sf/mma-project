import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';

type Props = NativeStackScreenProps<RootStackParamList, 'NotFound'>;

export const NotFoundScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-[#F3F4F6]">
        <Logo size="sm" showSlogan showNumber={false} />
        <View className="flex-row items-center gap-[8px]">
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            className="bg-white border border-[#E8EFF3] px-[14px] py-[6px] rounded-full"
          >
            <Text className="text-[14px] font-semibold text-black">Log In</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('AccountType')}
            className="bg-[#7E5DF6] px-[16px] py-[6px] rounded-full"
          >
            <Text className="text-[14px] font-semibold text-white">Join Free</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 24, gap: 18 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[24px] items-center gap-[14px]"
          style={{ elevation: 2 }}
        >
          <Text className="text-[56px] font-bold text-[#7E5DF6]">404</Text>
          <Text className="text-[26px] font-bold text-black text-center">
            Page Not Found
          </Text>
          <Text className="text-[14px] text-[#5A6270] text-center leading-[21px]">
            The challenge or route you requested may have moved, expired, or been archived.
          </Text>
        </View>

        <Button
          title="Return to Home"
          onPress={() => navigation.navigate('Main', { screen: 'Feed' })}
          variant="primary"
          fullWidth
          size="lg"
        />
        <Button
          title="Explore Challenges"
          onPress={() => navigation.navigate('Main', { screen: 'Challenges' })}
          variant="outline"
          fullWidth
          size="lg"
        />
      </ScrollView>
    </SafeAreaView>
  );
};
