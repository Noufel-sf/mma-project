import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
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

type Props = NativeStackScreenProps<RootStackParamList, 'CompleteProfile'>;

export const CompleteProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);

  const handleNext = () => {
    dispatch(updateSignupDraft({ country, city, phone, bio }));
    navigation.navigate('BackgroundIntro');
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingVertical: 16 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center px-[10px]">
          <View className="w-[220px] h-[220px] items-center justify-center mb-2">
            <Image
              source={require('@/assets/images/complete-profile-illustration.png')}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[30px] font-bold text-black text-center mb-1">
            Complete Your Profile
          </Text>
          <Text className="text-[16px] font-medium text-[#6B7280] text-center mb-5 px-4">
            Tell us a little about yourself to personalize your experience.
          </Text>

          <View className="w-full px-[22px] gap-[24px]">
            <View className="w-full gap-[14px]">
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setPhotoAdded(!photoAdded)}
                className="w-full h-[60px] bg-white rounded-[24px] px-[22px] flex-row items-center justify-between"
                style={{
                  borderWidth: 0.876,
                  borderColor: '#E1E3E4',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 7 },
                  shadowOpacity: 0.04,
                  shadowRadius: 13,
                  elevation: 2,
                }}
              >
                <Text className={`text-[14px] font-semibold ${photoAdded ? 'text-[#0F172A]' : 'text-[#9CA3AF]'}`}>
                  {photoAdded ? 'Profile Photo Selected ✓' : 'photo profile'}
                </Text>
                <FigmaIcon name="image" color={photoAdded ? '#7E5DF6' : '#9CA3AF'} />
              </TouchableOpacity>

              <TextField
                placeholder="Country"
                value={country}
                onChangeText={setCountry}
                rightIcon={<FigmaIcon name="location" />}
              />

              <TextField
                placeholder="City"
                value={city}
                onChangeText={setCity}
                rightIcon={<FigmaIcon name="location" />}
              />

              <TextField
                placeholder="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                rightIcon={<FigmaIcon name="call" />}
              />

              <TextField
                placeholder="Bio"
                value={bio}
                onChangeText={setBio}
                tall
                rightIcon={<FigmaIcon name="document" />}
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
                onPress={handleNext}
                variant="primary"
                style={{ width: 116 }}
              />
            </View>
          </View>

          <View className="mt-5">
            <PaginationDots total={7} activeIndex={2} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
