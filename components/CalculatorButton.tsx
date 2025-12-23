import React from 'react';
import { Pressable, Text } from 'react-native';
import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';

interface Props {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;

  color?: string;
  isBlackText?: boolean;
  doubleSize?: boolean;
}

export default function CalculatorButton({
  label,
  onPress,
  onLongPress,
  color = Colors.darkGray,
  isBlackText = false,
  doubleSize = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={[
        globalStyles.button,
        { backgroundColor: color },
        doubleSize && { width: 180 },
      ]}
    >
      <Text
        style={[
          globalStyles.buttonText,
          isBlackText && { color: 'black' },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
