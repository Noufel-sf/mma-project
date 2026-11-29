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
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { PaginationDots } from '@/components/ui/PaginationDots';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { FigmaIcon } from '@/components/ui/FigmaIcon';
import { useAppDispatch } from '@/store/hooks';
import { updateSignupDraft } from '@/store/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'ProviderOrgInfo'>;

export const ProviderOrgInfoScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('');
  const [industry, setIndustry] = useState('');
  const [country, setCountry] = useState('');
  const [website, setWebsite] = useState('');

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 16 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center px-[10px]">
          <View className="w-[210px] h-[210px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/complete-profile-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[28px] font-bold text-black text-center mb-5">
            Organization Information
          </Text>

          <View className="w-full px-[22px] gap-[24px]">
            <View className="w-full gap-[14px]">
              <TextField
                placeholder="Organization Name"
                value={orgName}
                onChangeText={setOrgName}
                rightIcon={<FigmaIcon name="providers" />}
              />

              <TextField
                placeholder="Organization Type"
                value={orgType}
                onChangeText={setOrgType}
                rightIcon={<FigmaIcon name="providers" />}
              />

              <TextField
                placeholder="Industry / Domain"
                value={industry}
                onChangeText={setIndustry}
                rightIcon={<FigmaIcon name="globe" />}
              />

              <TextField
                placeholder="Country"
                value={country}
                onChangeText={setCountry}
                rightIcon={<FigmaIcon name="location" />}
              />

              <TextField
                placeholder="Website"
                value={website}
                onChangeText={setWebsite}
                keyboardType="url"
                autoCapitalize="none"
                rightIcon={<FigmaIcon name="globe" />}
              />
            </View>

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
                      organizationName: orgName,
                      organizationType: orgType,
                      industry,
                      country,
                      website,
                    })
                  );
                  navigation.navigate('ProviderOrgType');
                }}
                variant="primary"
                style={{ width: 116 }}
              />
            </View>
          </View>

          <View className="mt-5">
            <PaginationDots total={6} activeIndex={2} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
