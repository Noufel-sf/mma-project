import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { MainTabParamList } from '@/navigation/types';
import { PublicHomeScreen } from '@/features/challenges/screens/PublicHomeScreen';
import { ChallengesFeedScreen } from '@/features/challenges/screens/ChallengesFeedScreen';
import { HowItWorksScreen } from '@/features/challenges/screens/HowItWorksScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { ProviderHomeScreen } from '@/features/provider/screens/ProviderHomeScreen';
import { ProviderAllChallengesScreen } from '@/features/provider/screens/ProviderAllChallengesScreen';
import { ProviderSubmissionsListScreen } from '@/features/provider/screens/ProviderSubmissionsListScreen';
import { ParticipantHomeScreen } from '@/features/participant/screens/ParticipantHomeScreen';
import { ParticipantSearchFiltersScreen } from '@/features/participant/screens/ParticipantSearchFiltersScreen';
import { ParticipantMyTeamsScreen } from '@/features/participant/screens/ParticipantMyTeamsScreen';
import { ParticipantMySubmissionsScreen } from '@/features/participant/screens/ParticipantMySubmissionsScreen';
import { AdminHomeScreen } from '@/features/admin/screens/AdminHomeScreen';
import { AdminChallengeModerationQueueScreen } from '@/features/admin/screens/AdminChallengeModerationQueueScreen';
import { AdminReportsScreen } from '@/features/admin/screens/AdminReportsScreen';
import { AdminPaymentsMonitorScreen } from '@/features/admin/screens/AdminPaymentsMonitorScreen';
import { AdminProfileScreen } from '@/features/admin/screens/AdminProfileScreen';
import { useAppSelector } from '@/store/hooks';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon: React.FC<{ name: keyof MainTabParamList; color: string }> = ({
  name,
  color,
}) => {
  const strokeProps = {
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (name === 'Feed') {
    return (
      <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Path d="M8.32219 14.7908H13.6526" {...strokeProps} />
        <Path
          d="M2.20002 12.5703C2.20002 7.4085 2.76285 7.76875 5.79243 4.95917C7.11793 3.89217 9.18042 1.83333 10.9615 1.83333C12.7417 1.83333 14.8454 3.88208 16.1828 4.95917C19.2124 7.76875 19.7743 7.4085 19.7743 12.5703C19.7743 20.1667 17.9786 20.1667 10.9872 20.1667C3.99578 20.1667 2.20002 20.1667 2.20002 12.5703Z"
          {...strokeProps}
        />
      </Svg>
    );
  }

  if (name === 'Challenges') {
    return (
      <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Path
          d="M6.05 4.03333C6.05 3.07083 6.78333 2.75 11 2.75C15.2167 2.75 15.95 3.07083 15.95 4.03333V8.15833C15.95 11.5958 13.8417 13.9333 11 13.9333C8.15833 13.9333 6.05 11.5958 6.05 8.15833V4.03333Z"
          {...strokeProps}
        />
        <Path
          d="M6.05 4.76667H4.49167C3.3 4.76667 2.56667 5.5 2.56667 6.69167C2.56667 8.43333 3.575 9.625 5.31667 9.80833L6.14167 9.9"
          {...strokeProps}
        />
        <Path
          d="M15.95 4.76667H17.5083C18.7 4.76667 19.4333 5.5 19.4333 6.69167C19.4333 8.43333 18.425 9.625 16.6833 9.80833L15.8583 9.9"
          {...strokeProps}
        />
        <Path d="M11 13.9333V17.2333" {...strokeProps} />
        <Path
          d="M7.425 19.25C7.975 17.6917 9.25833 17.2333 11 17.2333C12.7417 17.2333 14.025 17.6917 14.575 19.25H7.425Z"
          {...strokeProps}
        />
      </Svg>
    );
  }

  if (name === 'Teams') {
    return (
      <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Path
          d="M8.5 10.5C10.433 10.5 12 8.933 12 7C12 5.067 10.433 3.5 8.5 3.5C6.567 3.5 5 5.067 5 7C5 8.933 6.567 10.5 8.5 10.5Z"
          {...strokeProps}
        />
        <Path
          d="M14.5 9.8C15.9359 9.8 17.1 8.63594 17.1 7.2C17.1 5.76406 15.9359 4.6 14.5 4.6"
          {...strokeProps}
        />
        <Path
          d="M3.2 17.2C3.2 14.7 5.5 13.2 8.5 13.2C11.5 13.2 13.8 14.7 13.8 17.2"
          {...strokeProps}
        />
        <Path
          d="M15.4 13.5C17.4 13.9 18.8 15 18.8 17.2"
          {...strokeProps}
        />
      </Svg>
    );
  }

  if (name === 'About') {
    return (
      <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Path
          d="M4.125 11C4.125 3.3 4.85833 2.38333 11 2.38333C17.1417 2.38333 17.875 3.3 17.875 11C17.875 18.7 17.1417 19.6167 11 19.6167C4.85833 19.6167 4.125 18.7 4.125 11Z"
          {...strokeProps}
        />
        <Path d="M7.88333 7.51667H14.1167" {...strokeProps} />
        <Path d="M7.88333 12.5583L9.9 14.575L14.1167 10.3583" {...strokeProps} />
      </Svg>
    );
  }

  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M10 9.16667C11.7489 9.16667 13.1667 7.7489 13.1667 6C13.1667 4.2511 11.7489 2.83333 10 2.83333C8.2511 2.83333 6.83333 4.2511 6.83333 6C6.83333 7.7489 8.2511 9.16667 10 9.16667Z"
        {...strokeProps}
      />
      <Path
        d="M10 11.5833C6.41667 11.5833 4 12.5 4 14.4167C4 16.3333 6.41667 17.3333 10 17.3333C13.5833 17.3333 16 16.3333 16 14.4167C16 12.5 13.5833 11.5833 10 11.5833Z"
        {...strokeProps}
      />
    </Svg>
  );
};

const tabLabels: Record<keyof MainTabParamList, string> = {
  Feed: 'Home',
  Challenges: 'Challenges',
  Teams: 'Teams',
  About: 'About',
  Profile: 'Profile',
};

const FloatingPillTabBar: React.FC<
  BottomTabBarProps & {
    isProvider: boolean;
    isAdmin: boolean;
    isAuthenticatedParticipant: boolean;
  }
> = ({ state, navigation, isProvider, isAdmin, isAuthenticatedParticipant }) => {
  const insets = useSafeAreaInsets();
  const labels: Record<keyof MainTabParamList, string> = isAdmin
    ? {
        Feed: 'Home',
        Challenges: 'Providers',
        Teams: 'Reports',
        About: 'Payments',
        Profile: 'Profile',
      }
    : isProvider
    ? {
        Feed: 'Home',
        Challenges: 'Challenges',
        Teams: 'Teams',
        About: 'Submissions',
        Profile: 'Profile',
      }
    : isAuthenticatedParticipant
    ? {
        Feed: 'Home',
        Challenges: 'Challenges',
        Teams: 'Teams',
        About: 'Submissions',
        Profile: 'Profile',
      }
    : tabLabels;

  return (
    <View
      style={{
        position: 'absolute',
        bottom: Math.max(insets.bottom, 16),
        left: 24,
        right: 24,
        height: 67,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.94)',
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.12)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 4,
      }}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const routeName = route.name as keyof MainTabParamList;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            activeOpacity={0.85}
            onPress={onPress}
            style={
              isFocused
                ? {
                    backgroundColor: '#EBE5F7',
                    height: 36,
                    borderRadius: 20,
                    paddingHorizontal: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                  }
                : {
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }
            }
          >
            <TabIcon
              name={routeName}
              color={isFocused ? '#7E5DF6' : '#5A6270'}
            />
            {isFocused && (
              <Text
                style={{
                  color: '#7E5DF6',
                  fontSize: 12,
                  fontWeight: '600',
                  letterSpacing: 0.3,
                }}
              >
                {labels[routeName]}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const MainTabNavigator: React.FC = () => {
  const selectedRole = useAppSelector((state) => state.auth.selectedRole);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const isAdmin = selectedRole === 'admin';
  const isProvider = selectedRole === 'provider';
  const isAuthenticatedParticipant = isAuthenticated && !isProvider && !isAdmin;

  return (
    <Tab.Navigator
      tabBar={(props) => (
        <FloatingPillTabBar
          {...props}
          isProvider={isProvider}
          isAdmin={isAdmin}
          isAuthenticatedParticipant={isAuthenticatedParticipant}
        />
      )}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Feed"
        component={
          (isAdmin
            ? AdminHomeScreen
            : isProvider
            ? ProviderHomeScreen
            : isAuthenticatedParticipant
            ? ParticipantHomeScreen
            : PublicHomeScreen) as any
        }
      />
      <Tab.Screen
        name="Challenges"
        component={
          (isAdmin
            ? AdminChallengeModerationQueueScreen
            : isProvider
            ? ProviderAllChallengesScreen
            : isAuthenticatedParticipant
            ? ParticipantSearchFiltersScreen
            : ChallengesFeedScreen) as any
        }
      />
      {(isAuthenticatedParticipant || isAdmin) && (
        <Tab.Screen
          name="Teams"
          component={
            (isAdmin ? AdminReportsScreen : ParticipantMyTeamsScreen) as any
          }
        />
      )}
      <Tab.Screen
        name="About"
        component={
          (isAdmin
            ? AdminPaymentsMonitorScreen
            : isProvider
            ? ProviderSubmissionsListScreen
            : isAuthenticatedParticipant
            ? ParticipantMySubmissionsScreen
            : HowItWorksScreen) as any
        }
      />
      <Tab.Screen
        name="Profile"
        component={(isAdmin ? AdminProfileScreen : ProfileScreen) as any}
      />
    </Tab.Navigator>
  );
};
