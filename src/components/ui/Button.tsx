import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      className={`items-center justify-center rounded-[24px] ${
        isPrimary
          ? 'bg-[#7E5DF6]'
          : 'bg-white border-[1.5px] border-[#E8EFF3]'
      } ${
        size === 'sm'
          ? 'px-5 h-[44px]'
          : size === 'lg'
          ? 'px-[40px] h-[55px]'
          : 'px-[36px] h-[55px]'
      } ${fullWidth ? 'w-full' : ''}`}
      style={[
        { opacity: disabled ? 0.5 : 1 },
        !isPrimary && {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.04,
          shadowRadius: 10,
          elevation: 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? '#FFFFFF' : '#7E5DF6'} />
      ) : (
        <Text
          className={`text-center ${
            isPrimary
              ? 'text-white font-medium text-[18px]'
              : 'text-black font-semibold text-[16px]'
          }`}
          style={textStyle}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};
