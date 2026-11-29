import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Button } from '@/components/ui/Button';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { useAppSelector } from '@/store/hooks';
import { useUpdateProfileMutation } from '@/hooks/queries/useProfileQueries';
import { ApiError } from '@/services/api/client';
import { ArrowLeft, Bell } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

const skillChoices = ['UI/UX Design', 'React Native', 'Python'];

export const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const user = useAppSelector((state) => state.auth.user);
  const updateProfileMutation = useUpdateProfileMutation();

  const [fullName, setFullName] = useState(user?.fullName || 'Amina Benali');
  const [title, setTitle] = useState(
    user?.professionalTitle || 'Senior Product Designer & CS Grad'
  );
  const [bio, setBio] = useState(
    user?.bio || 'Human-centered AI & FinTech designer in Algiers.'
  );
  const [education, setEducation] = useState(
    user?.education || 'ESI Algiers · MSc Computer Science (2025)'
  );
  const [portfolio, setPortfolio] = useState(
    user?.portfolioUrl || 'https://github.com/amina-benali'
  );
  const [focusedField, setFocusedField] = useState<string>('bio');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    user?.skills?.length ? user.skills : ['UI/UX Design', 'React Native']
  );

  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AB';

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSave = () => {
    updateProfileMutation.mutate(
      {
        fullName,
        professionalTitle: title,
        bio,
        education,
        portfolioUrl: portfolio,
        skills: selectedSkills,
      },
      {
        onSuccess: () => {
          Alert.alert('Profile Updated', 'Your profile changes have been saved.', [
            { text: 'OK', onPress: () => navigation.goBack() },
          ]);
        },
        onError: (err) => {
          Alert.alert(
            'Update Failed',
            err instanceof ApiError ? err.message : 'Unable to save profile changes.'
          );
        },
      }
    );
  };

  const renderField = (
    key: string,
    label: string,
    value: string,
    onChangeText: (v: string) => void
  ) => {
    const isFocused = focusedField === key;
    return (
      <View className="w-full gap-[6px]">
        <Text className="text-[14px] font-semibold text-black">{label}</Text>
        <View
          className="bg-white h-[60px] rounded-[24px] px-[20px] justify-center"
          style={{
            borderWidth: isFocused ? 2 : 1,
            borderColor: isFocused ? '#7E5DF6' : '#E1E3E4',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 7 },
            shadowOpacity: 0.04,
            shadowRadius: 13,
            elevation: 2,
          }}
        >
          <TextInput
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setFocusedField(key)}
            className="text-[14px] font-semibold text-black py-0"
          />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-3">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center border border-[#F3F4F6]"
          style={{ elevation: 1 }}
        >
          <ArrowLeft size={20} color="#000000" />
        </TouchableOpacity>
        <Text className="text-[17.5px] font-semibold text-black">Profile</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => Alert.alert('Notifications', 'No new notifications.')}
          className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center border border-[#F3F4F6]"
          style={{ elevation: 1 }}
        >
          <Bell size={20} color="#000000" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 32, gap: 18 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar & Change Photo */}
        <View className="flex-row items-center gap-[16px]">
          <View className="w-[76px] h-[76px] rounded-full bg-[#7E5DF6] items-center justify-center">
            <Text className="text-[24px] font-bold text-white">{initials}</Text>
          </View>
          <View className="gap-[4px]">
            <Text className="text-[18px] font-bold text-black">{fullName}</Text>
            <TouchableOpacity
              onPress={() => Alert.alert('Photo', 'Select JPG or PNG from gallery.')}
            >
              <Text className="text-[13px] font-semibold text-[#7E5DF6]">
                Change profile photo (JPG/PNG)
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {renderField('fullName', 'Full Name', fullName, setFullName)}
        {renderField('title', 'Professional Title', title, setTitle)}
        {renderField('bio', 'Short Bio', bio, setBio)}
        {renderField('education', 'Education', education, setEducation)}
        {renderField('portfolio', 'Portfolio / GitHub URL', portfolio, setPortfolio)}

        {/* Skills & Expertise */}
        <Text className="text-[16px] font-bold text-black mt-1">
          {'Skills & Expertise'}
        </Text>
        <View className="flex-row flex-wrap gap-[8px]">
          {skillChoices.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <TouchableOpacity
                key={skill}
                activeOpacity={0.8}
                onPress={() => toggleSkill(skill)}
                className="bg-white rounded-[20px] px-[14px] py-[8px]"
                style={{
                  borderWidth: 1,
                  borderColor: isSelected ? '#7E5DF6' : '#9CA3AF',
                }}
              >
                <Text className="text-[13px] text-black">{skill}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bottom Buttons */}
        <View className="flex-row gap-[12px] mt-2">
          <Button
            title="Cancel"
            onPress={() => navigation.goBack()}
            variant="outline"
            style={{ flex: 0.85 }}
          />
          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={updateProfileMutation.isPending}
            variant="primary"
            style={{ flex: 1.15 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
