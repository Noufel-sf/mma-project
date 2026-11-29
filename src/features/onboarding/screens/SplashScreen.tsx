import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { Logo } from '@/components/ui/Logo';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useAppDispatch } from '@/store/hooks';
import { loginSuccess, setHydrated } from '@/store/slices/authSlice';
import { tokenStorage } from '@/services/storage/tokenStorage';
import { profileService } from '@/services/api/profileService';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const [progress, setProgress] = useState(0.2);
  const dispatch = useAppDispatch();

  useEffect(() => {
    let mounted = true;

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 0.9 ? 0.9 : prev + 0.25));
    }, 300);

    async function bootstrapSession() {
      let authenticated = false;
      try {
        const token = await tokenStorage.getAccessToken();
        if (token) {
          const user = await profileService.getMe();
          if (mounted) {
            dispatch(loginSuccess(user));
            authenticated = true;
          }
        }
      } catch {
        await tokenStorage.clearTokens();
      } finally {
        if (mounted) {
          dispatch(setHydrated(true));
          setProgress(1);
          setTimeout(() => {
            if (!mounted) return;
            if (authenticated) {
              navigation.replace('Main', { screen: 'Feed' });
            } else {
              navigation.replace('Welcome');
            }
          }, 400);
        }
      }
    }

    bootstrapSession();

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [dispatch, navigation]);

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View className="flex-1 items-center justify-center px-6">
        <Logo size="lg" showSlogan showNumber={false} />
        <View className="mt-4">
          <ProgressBar progress={progress} width={80} />
        </View>
      </View>
    </SafeAreaView>
  );
};
