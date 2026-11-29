import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { RoleCard } from '@/components/ui/RoleCard';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedRole } from '@/store/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'AccountType'>;

export const AccountTypeScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 16, paddingHorizontal: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="w-[240px] h-[240px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/account-type-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[28px] font-bold text-black text-center mb-1">
            Choose Your Account Type
          </Text>

          <Text className="text-[14px] font-medium text-[#6B7280] text-center mb-4 px-2">
            Select once at registration — permanent & cannot be changed later.
          </Text>

          <View className="w-full">
            <RoleCard
              title="Solution Seeker"
              description="I want to explore challenges, collaborate with others, and submit innovative solutions."
              selected={selectedRole === 'seeker'}
              onSelect={() => dispatch(setSelectedRole('seeker'))}
            />

            <RoleCard
              title="Challenge Provider"
              description="I represent a company, organization, or individual looking to share challenges and find innovative solutions."
              selected={selectedRole === 'provider'}
              onSelect={() => dispatch(setSelectedRole('provider'))}
            />
          </View>

          <View className="flex-row items-center justify-center gap-[20px] mt-4">
            <Button
              title="return"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={{ width: 126 }}
            />
            <Button
              title="next"
              onPress={() => navigation.navigate('Register')}
              variant="primary"
              style={{ width: 116 }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
