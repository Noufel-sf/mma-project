import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { ArrowLeft, Bell, LogOut } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const professionalSkills = [
  'UI/UX Design',
  'React Native',
  'Python',
  'FinTech',
  'Smart Mobility',
];

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const [activeTab, setActiveTab] = useState<'personal' | 'professional' | 'settings'>('personal');
  const [twoFactor, setTwoFactor] = useState(true);
  const [challengeAlerts, setChallengeAlerts] = useState(true);
  const [teamInvites, setTeamInvites] = useState(true);

  const fullName = user?.fullName || 'Amina Benali';
  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const email = user?.email || 'amina.benali@point43.dz';
  const roleLabel = selectedRole === 'provider' ? 'Challenge Provider' : 'Solution Seeker';

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          dispatch(logout());
          navigation.replace('Login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackgroundGlow variant="default" />

      {/* Top Header */}
      <View className="flex-row items-center justify-between px-6 py-3">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Main', { screen: 'Feed' })}
          className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center border border-[#F3F4F6]"
          style={{ elevation: 1 }}
        >
          <ArrowLeft size={20} color="#000000" />
        </TouchableOpacity>
        <Text className="text-[17.5px] font-semibold text-black">Profile</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => Alert.alert('Notifications', 'You are all caught up!')}
          className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center border border-[#F3F4F6]"
          style={{ elevation: 1 }}
        >
          <Bell size={20} color="#000000" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 6, paddingBottom: 108, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Card */}
        <View
          className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[10px]"
          style={{ elevation: 1 }}
        >
          <View className="flex-row items-center gap-[12px]">
            <View className="w-[56px] h-[56px] rounded-full bg-[#7E5DF6] items-center justify-center">
              <Text className="text-[19px] font-bold text-white">{initials}</Text>
            </View>

            <View className="flex-1 gap-[3px]">
              <View className="flex-row items-center justify-between">
                <Text className="text-[16.5px] font-bold text-[#111827]">
                  {fullName}
                </Text>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('EditProfile')}
                  className="bg-[#F4F0FF] border border-[#DDD6FE] px-[10px] py-[4px] rounded-full"
                >
                  <Text className="text-[11px] font-semibold text-[#5E38F4]">
                    Edit Profile
                  </Text>
                </TouchableOpacity>
              </View>

              <Text className="text-[12px] text-[#6B7280]">
                {user?.professionalTitle || 'Senior Product Designer'} · Algiers, DZ
              </Text>

              <View className="flex-row items-center gap-[8px] mt-0.5">
                <View className="bg-[#EBE5F7] px-[12px] py-[4px] rounded-full">
                  <Text className="text-[#7E5DF6] text-[12px] font-semibold">
                    {roleLabel}
                  </Text>
                </View>
                <Text className="text-[11.5px] font-medium text-[#059669]">
                  Verified · 92 pts
                </Text>
              </View>
            </View>
          </View>

          {/* Profile Completion */}
          <View className="bg-[#FAF8FF] rounded-[10px] px-[12px] py-[7px] flex-row items-center justify-between">
            <Text className="text-[11.5px] font-semibold text-[#5E38F4]">
              Profile Completion · 85%
            </Text>
            <View className="w-[110px] h-[6px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <View className="h-full bg-[#7E5DF6] rounded-full" style={{ width: 94 }} />
            </View>
          </View>
        </View>

        {/* Pill Tabs */}
        <View className="bg-[#F3F4F6] flex-row gap-[4px] h-[44px] p-[4px] rounded-full">
          {([
            { id: 'personal', label: 'Personal Info' },
            { id: 'professional', label: 'Professional' },
            { id: 'settings', label: 'Settings' },
          ] as const).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.85}
                onPress={() => setActiveTab(tab.id)}
                className={`flex-1 h-full items-center justify-center rounded-full ${
                  isSelected ? 'bg-[#7E5DF6]' : ''
                }`}
              >
                <Text
                  className={`text-[12px] font-semibold ${
                    isSelected ? 'text-white' : 'text-[#374151]'
                  }`}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {activeTab === 'personal' && (
          <>
            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[10px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Personal & Contact'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Full Name</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">{fullName}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Email Address</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">{email}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Phone Number</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">+213 551 23 45 67</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">{'Country & City'}</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">Algiers, Algeria</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Member Since</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">2026</Text>
              </View>
            </View>

            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[10px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Activity & Credentials'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Certificates Earned</Text>
                <Text className="text-[12.5px] font-semibold text-[#5E38F4]">2 Verified ›</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Challenges Joined</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">3 Active</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Active Team</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">Atlas Builders (Lead)</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">{'Report & Complaint'}</Text>
                <Text className="text-[12.5px] font-semibold text-[#5E38F4]">Send to Admin ›</Text>
              </View>
            </View>
          </>
        )}

        {activeTab === 'professional' && (
          <>
            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[9px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Academic & Career'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Professional Title</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">
                  {user?.professionalTitle || 'Senior Product Designer'}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Education</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">ESI Algiers · MSc CS (2025)</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Field of Study</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">
                  {'AI & Human-Computer Interaction'}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Portfolio / GitHub</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">github.com/amina-benali</Text>
              </View>
            </View>

            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[12px] gap-[8px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Skills & Areas of Interest'}
              </Text>
              <View className="flex-row flex-wrap gap-[6px]">
                {professionalSkills.map((chip) => (
                  <View key={chip} className="bg-[#F4F0FF] px-[10px] py-[4px] rounded-full">
                    <Text className="text-[11.5px] font-semibold text-[#5E38F4]">{chip}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[12px] gap-[6px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">About Me</Text>
              <Text className="text-[12px] text-[#6B7280] leading-[18px]">
                Building human-centered AI and FinTech interfaces in Algiers and competing in innovation challenges.
              </Text>
            </View>
          </>
        )}

        {activeTab === 'settings' && (
          <>
            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[10px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Account & Security'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Account Type</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">
                  {roleLabel} (Locked)
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
                className="flex-row items-center justify-between"
              >
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Password</Text>
                <Text className="text-[12.5px] font-semibold text-[#5E38F4]">Update Password ›</Text>
              </TouchableOpacity>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Two-Factor Auth</Text>
                <Switch
                  value={twoFactor}
                  onValueChange={setTwoFactor}
                  trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>

            <View className="bg-white border border-[#EAECEF] rounded-[18px] px-[16px] py-[14px] gap-[10px]">
              <Text className="text-[14.5px] font-bold text-[#111827]">
                {'Notifications & Preferences'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Challenge Alerts</Text>
                <Switch
                  value={challengeAlerts}
                  onValueChange={setChallengeAlerts}
                  trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Team Invitations</Text>
                <Switch
                  value={teamInvites}
                  onValueChange={setTeamInvites}
                  trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Language</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">English / العربية</Text>
              </View>
              <TouchableOpacity
                onPress={() => Alert.alert('Report & Complaint', 'Your report form is ready.')}
                className="flex-row items-center justify-between"
              >
                <Text className="text-[12.5px] font-medium text-[#6B7280]">{'Report & Complaint'}</Text>
                <Text className="text-[12.5px] font-semibold text-[#5E38F4]">Send to Admin ›</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Delete Account', 'Are you sure you want to request account deletion?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Request Deletion', style: 'destructive' },
                  ])
                }
                className="flex-row items-center justify-between"
              >
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Delete Account</Text>
                <Text className="text-[12.5px] font-semibold text-[#DC2626]">Request Deletion</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleLogout}
              className="flex-row items-center justify-center gap-2 py-3 rounded-[18px] bg-red-50 border border-red-200"
            >
              <LogOut size={16} color="#EF4444" />
              <Text className="text-[13.5px] font-semibold text-red-500">Log Out</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
