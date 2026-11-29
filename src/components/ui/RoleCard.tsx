import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

interface RoleCardProps {
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export const RoleCard: React.FC<RoleCardProps> = ({
  title,
  description,
  selected,
  onSelect,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onSelect}
      className="w-full rounded-[20px] bg-white border-2 flex-row items-center justify-between mb-3"
      style={{
        paddingHorizontal: 18,
        paddingVertical: 20,
        borderColor: selected ? '#7E5DF6' : '#9CA3AF',
      }}
    >
      <View className="flex-1 pr-4">
        <Text className="text-[18px] font-bold text-black mb-2">{title}</Text>
        <Text className="text-[15px] font-medium text-[#6B7280] leading-[24px]">
          {description}
        </Text>
      </View>

      {/* Radio Circle */}
      <View
        className="w-4 h-4 rounded-full border-2 items-center justify-center"
        style={{
          borderColor: selected ? '#7E5DF6' : '#9CA3AF',
        }}
      >
        {selected && <View className="w-2 h-2 rounded-full bg-[#7E5DF6]" />}
      </View>
    </TouchableOpacity>
  );
};
