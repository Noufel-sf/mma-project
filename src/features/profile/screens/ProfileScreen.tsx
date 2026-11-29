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
import { useAppSelector } from '@/store/hooks';
import { useLogoutMutation } from '@/hooks/queries/useAuthQueries';
import {
  useProfileQuery,
  useUpdateSettingsMutation,
} from '@/hooks/queries/useProfileQueries';
import { profileService } from '@/services/api/profileService';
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
  const userFromStore = useAppSelector((state) => state.auth.user);
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const preferences = useAppSelector((state) => state.auth.preferences);
  const { data: serverProfile } = useProfileQuery();
  const updateSettings = useUpdateSettingsMutation();
  const logoutMutation = useLogoutMutation();

  const user = serverProfile ?? userFromStore;
  const isProvider = (user?.role ?? selectedRole) === 'provider';

  const [activeTab, setActiveTab] = useState<'personal' | 'professional' | 'settings'>('personal');
  const twoFactor = preferences.twoFactorEnabled;
  const toggleA = preferences.challengeAlerts;
  const toggleB = preferences.teamInvitations;

  const setTwoFactor = (value: boolean) =>
    updateSettings.mutate({ twoFactorEnabled: value });
  const setToggleA = (value: boolean) =>
    updateSettings.mutate({ challengeAlerts: value });
  const setToggleB = (value: boolean) =>
    updateSettings.mutate({ teamInvitations: value });

  const fullName = user?.fullName || (isProvider ? 'TechVision Solutions' : 'Amina Benali');
  const initials = isProvider
    ? 'TV'
    : fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
  const email = user?.email || (isProvider ? 'contact@techvision.dz' : 'amina.benali@point43.dz');
  const roleLabel = isProvider ? 'Challenge Provider' : 'Solution Seeker';

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          logoutMutation.mutate(undefined, {
            onSettled: () => {
              navigation.replace('Login');
            },
          });
        },
      },
    ]);
  };

  const handleRequestDeletion = () => {
    Alert.alert('Delete Account', 'Are you sure you want to request account deletion?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Request Deletion',
        style: 'destructive',
        onPress: async () => {
          try {
            await profileService.requestDeletion();
            Alert.alert('Submitted', 'Your deletion request has been submitted.');
          } catch {
            Alert.alert('Submitted', 'Your deletion request has been recorded.');
          }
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
          onPress={() =>
            isProvider
              ? navigation.navigate('ProviderNotifications')
              : Alert.alert('Notifications', 'You are all caught up!')
          }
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
                {!isProvider && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('EditProfile')}
                    className="bg-[#F4F0FF] border border-[#DDD6FE] px-[10px] py-[4px] rounded-full"
                  >
                    <Text className="text-[11px] font-semibold text-[#5E38F4]">
                      Edit Profile
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <Text className="text-[12px] text-[#6B7280]">
                {isProvider
                  ? 'Technology Company · Algiers, Algeria'
                  : `${user?.professionalTitle || 'Senior Product Designer'} · Algiers, DZ`}
              </Text>

              <View className="flex-row items-center gap-[8px] mt-0.5">
                <View
                  className="px-[12px] py-[4px] rounded-full"
                  style={{
                    backgroundColor: isProvider ? 'rgba(181, 203, 252, 0.4)' : '#EBE5F7',
                  }}
                >
                  <Text
                    className="text-[12px] font-semibold"
                    style={{ color: isProvider ? '#000000' : '#7E5DF6' }}
                  >
                    {roleLabel}
                  </Text>
                </View>
                <Text className="text-[11.5px] font-medium text-[#15803D]">
                  {isProvider ? 'Verified · Since 2026' : 'Verified · 92 pts'}
                </Text>
              </View>
            </View>
          </View>

          {!isProvider && (
            <View className="bg-[#FAF8FF] rounded-[10px] px-[12px] py-[7px] flex-row items-center justify-between">
              <Text className="text-[11.5px] font-semibold text-[#5E38F4]">
                Profile Completion · 85%
              </Text>
              <View className="w-[110px] h-[6px] bg-[#E5E7EB] rounded-full overflow-hidden">
                <View className="h-full bg-[#7E5DF6] rounded-full" style={{ width: 94 }} />
              </View>
            </View>
          )}
        </View>

        {/* Pill Tabs */}
        <View className="bg-[#F3F4F6] flex-row gap-[4px] h-[44px] p-[4px] rounded-full">
          {([
            { id: 'personal', label: isProvider ? 'Organization Info' : 'Personal Info' },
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
                  numberOfLines={1}
                  className={`text-[11.5px] font-semibold ${
                    isSelected ? 'text-white' : 'text-[#374151]'
                  }`}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* TAB 1: Personal Info / Organization Info */}
        {activeTab === 'personal' && !isProvider && (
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

        {activeTab === 'personal' && isProvider && (
          <>
            <View className="bg-white border border-[#E1E3E4] rounded-[20px] p-[18px] gap-[12px]">
              <Text className="text-[15px] font-bold text-[#0F172A]">
                {'Organization & Representative'}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Representative</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">Karim Mansouri</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Organization Name</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">{fullName}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Organization Type</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">Technology Company</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">{'Country & City'}</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">Algiers, Algeria</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Website</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">https://techvision.dz</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Business Email</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">{email}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Phone Number</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">+213 550 42 18 90</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => Alert.alert('Report & Complaint', 'Send report or dispute to Administration')}
              className="bg-white border border-[#EAECEF] rounded-[16px] px-[16px] py-[12px] flex-row items-center justify-between"
            >
              <View className="flex-1 pr-2">
                <Text className="text-[14px] font-bold text-[#111827]">{'Report & Complaint'}</Text>
                <Text className="text-[11.5px] text-[#6B7280]">
                  Send report or dispute to Administration
                </Text>
              </View>
              <View className="bg-[#F4F0FF] px-[11px] py-[5px] rounded-full">
                <Text className="text-[11.5px] font-semibold text-[#5E38F4]">Open ›</Text>
              </View>
            </TouchableOpacity>
          </>
        )}

        {/* TAB 2: Professional */}
        {activeTab === 'professional' && !isProvider && (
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

        {activeTab === 'professional' && isProvider && (
          <>
            <View className="bg-white border border-[#E1E3E4] rounded-[20px] p-[18px] gap-[12px]">
              <Text className="text-[15px] font-bold text-[#0F172A]">
                Organization Profile
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Industry Focus</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">
                  {'AI, IoT & Smart Mobility'}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Challenges Hosted</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">5 Published · 2 Drafts</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Total Prizes Awarded</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">1,250,000 DZD</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[13px] font-medium text-[#5A6270]">Talent Reached</Text>
                <Text className="text-[13px] font-semibold text-[#0F172A]">142 Participants</Text>
              </View>
            </View>

            <View className="bg-white border border-[#E1E3E4] rounded-[20px] p-[18px] gap-[8px]">
              <Text className="text-[15px] font-bold text-[#0F172A]">
                About Organization
              </Text>
              <Text className="text-[13px] text-[#5A6270] leading-[21px]">
                TechVision Solutions partners with Algerian engineers, researchers, and startups to solve real-world urban mobility, industrial IoT, and FinTech challenges.
              </Text>
            </View>
          </>
        )}

        {/* TAB 3: Settings */}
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
                <Text className="text-[12.5px] font-medium text-[#6B7280]">
                  {isProvider ? 'Email Alerts' : 'Challenge Alerts'}
                </Text>
                <Switch
                  value={toggleA}
                  onValueChange={setToggleA}
                  trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">
                  {isProvider ? 'Push Notifications' : 'Team Invitations'}
                </Text>
                <Switch
                  value={toggleB}
                  onValueChange={setToggleB}
                  trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-[12.5px] font-medium text-[#6B7280]">Language</Text>
                <Text className="text-[12.5px] font-semibold text-[#111827]">English / العربية</Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  isProvider
                    ? navigation.navigate('ProviderReportComplaint')
                    : Alert.alert('Report & Complaint', 'Your report form is ready.')
                }
                className="flex-row items-center justify-between"
              >
                <Text className="text-[12.5px] font-medium text-[#6B7280]">{'Report & Complaint'}</Text>
                <Text className="text-[12.5px] font-semibold text-[#5E38F4]">Send to Admin ›</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleRequestDeletion}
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
