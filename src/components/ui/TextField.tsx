import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  tall?: boolean;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  rightIcon,
  secureTextEntry,
  containerClassName = '',
  tall = false,
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <View className={`w-full ${containerClassName}`}>
      {label ? (
        <Text className="text-[13px] font-semibold text-[#374151] mb-1.5 ml-1">
          {label}
        </Text>
      ) : null}
      <View
        className={`w-full bg-white rounded-[24px] px-[22px] flex-row justify-between ${
          tall ? 'h-[97px] items-start py-[12px]' : 'h-[60px] items-center'
        }`}
        style={{
          borderWidth: 0.876,
          borderColor: error ? '#F87171' : '#E1E3E4',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 7 },
          shadowOpacity: 0.04,
          shadowRadius: 13,
          elevation: 2,
        }}
      >
        <TextInput
          className={`flex-1 text-[14px] text-[#0F172A] font-semibold pr-2 py-0 ${
            tall ? 'h-full' : ''
          }`}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={isSecure}
          multiline={tall}
          textAlignVertical={tall ? 'top' : 'center'}
          {...props}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setIsSecure(!isSecure)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {isSecure ? (
              <EyeOff size={22} color="#9CA3AF" />
            ) : (
              <Eye size={22} color="#7E5DF6" />
            )}
          </TouchableOpacity>
        ) : (
          rightIcon && <View>{rightIcon}</View>
        )}
      </View>

      {error ? (
        <Text className="text-red-500 text-xs mt-1.5 ml-4 font-medium">
          {error}
        </Text>
      ) : null}
    </View>
  );
};
