import React from 'react';
import { View, Text } from 'react-native';
import { fonts } from '../theme/type';

interface MaturityTagProps {
  tag: string;
  bg: string;
  color: string;
  size?: number;
  radius?: number;
  fontSize?: number;
}

export function MaturityTag({ tag, bg, color, size = 40, radius = 11, fontSize = 17 }: MaturityTagProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Text style={{ fontFamily: fonts.display, fontSize, color, lineHeight: fontSize * 1.05 }}>{tag}</Text>
    </View>
  );
}
