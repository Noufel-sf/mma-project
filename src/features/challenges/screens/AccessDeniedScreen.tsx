import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { AlertCircle, ArrowLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'AccessDenied'>;

export const AccessDeniedScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      <View className="flex-row items-center justify-between px-6 py-4 border-b border-[#F3F4F6]">
        {navigation.canGoBack() ? (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-9 h-9 rounded-full bg-[#F3F4F6] items-center justify-center"
          >
            <ArrowLeft size={18} color="#000000" />
          </TouchableOpacity>
        ) : (
          <View className="w-9" />
        )}
        <Text className="text-[18px] font-semibold text-black">
          Permission Required
        </Text>
        <View className="w-9" />
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 24, gap: 18 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          className="bg-white border border-[#E8EFF3] rounded-[24px] p-[24px] items-center gap-[14px]"
          style={{ elevation: 2 }}
        >
          <View
            className="px-[14px] py-[6px] rounded-full"
            style={{ backgroundColor: 'rgba(255, 5, 0, 0.1)' }}
          >
            <Text className="text-[12px] font-semibold text-[#FF0500]">
              HTTP 403 · ACCESS RESTRICTED
            </Text>
          </View>

          <Text className="text-[28px] font-bold text-black text-center">
            Access Denied
          </Text>

          <Text className="text-[14px] text-[#5A6270] text-center leading-[21px]">
            Your account type (Solution Seeker) does not have permission to open /provider/payouts. This workspace is restricted to Challenge Provider accounts.
          </Text>

          <View
            className="w-full rounded-[20px] px-[16px] py-[14px] flex-row items-center gap-[12px]"
            style={{
              backgroundColor: 'rgba(255, 5, 0, 0.08)',
              borderWidth: 1,
              borderColor: '#FF0500',
            }}
          >
            <AlertCircle size={22} color="#FF0500" />
            <Text className="flex-1 text-[13px] font-semibold text-[#FF0500] leading-[19px]">
              Access restricted: Account types are permanent and cannot be switched.
            </Text>
          </View>
        </View>

        <Button
          title="Back to Dashboard"
          onPress={() => navigation.navigate('Main', { screen: 'Feed' })}
          variant="primary"
          fullWidth
          size="lg"
        />
      </ScrollView>
    </SafeAreaView>
  );
};
