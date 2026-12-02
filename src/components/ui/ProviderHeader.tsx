import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Bell } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';

interface ProviderHeaderProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
  showBell?: boolean;
  unreadCount?: number;
  bellRoute?: 'ProviderNotifications' | 'ParticipantNotifications' | 'AdminNotifications';
}

export const ProviderHeader: React.FC<ProviderHeaderProps> = ({
  title,
  onBack,
  showBack = true,
  showBell = true,
  unreadCount = 3,
  bellRoute,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const selectedRole = useAppSelector((s) => s.auth.selectedRole);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleNotifications = () => {
    const target =
      bellRoute ??
      (selectedRole === 'admin'
        ? 'AdminNotifications'
        : selectedRole === 'provider'
        ? 'ProviderNotifications'
        : 'ParticipantNotifications');
    navigation.navigate(target);
  };

  return (
    <View style={styles.container}>
      {showBack ? (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleBack}
          style={styles.circleButton}
        >
          <ArrowLeft size={20} color="#111827" />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholderButton} />
      )}

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {showBell ? (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleNotifications}
          style={styles.circleButton}
        >
          <Bell size={20} color="#111827" />
          {unreadCount > 0 ? <View style={styles.unreadDot} /> : null}
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholderButton} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 14,
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EFF3',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  placeholderButton: {
    width: 44,
    height: 44,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'Cairo-Bold',
    fontWeight: '800',
    fontSize: 19,
    lineHeight: 28,
    letterSpacing: -0.2,
    color: '#0F172A',
    paddingHorizontal: 8,
  },
  unreadDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#7E5DF6',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
});
