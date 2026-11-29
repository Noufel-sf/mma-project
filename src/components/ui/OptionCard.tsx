import React from 'react';
import { TouchableOpacity, View, Text, ViewStyle } from 'react-native';

interface OptionCardProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  label,
  selected,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className="bg-white rounded-[20px] flex-row items-center justify-between"
      style={[
        {
          height: 46,
          paddingHorizontal: 13,
          borderWidth: 1,
          borderColor: selected ? '#7E5DF6' : '#9CA3AF',
        },
        style,
      ]}
    >
      <Text
        numberOfLines={1}
        className="flex-1 text-[13px] text-black pr-2"
      >
        {label}
      </Text>

      <View
        className="w-4 h-4 rounded-full border-2 items-center justify-center"
        style={{ borderColor: selected ? '#7E5DF6' : '#9CA3AF' }}
      >
        {selected && <View className="w-2 h-2 rounded-full bg-[#7E5DF6]" />}
      </View>
    </TouchableOpacity>
  );
};
