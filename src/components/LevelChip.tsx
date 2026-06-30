import React from 'react';
import { View, Text } from 'react-native';
import { Meter } from './Meter';
import { MAT } from '../theme/colors';
import { fonts } from '../theme/type';

interface LevelChipProps {
  lvl: 0 | 1 | 2 | 3 | 4;
  segW?: number;
  segH?: number;
  fontSize?: number;
  withBg?: boolean;
}

export function LevelChip({ lvl, segW = 6, segH = 12, fontSize = 11, withBg = true }: LevelChipProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: withBg ? MAT.bg[lvl] : 'transparent',
        paddingHorizontal: withBg ? 9 : 0,
        paddingVertical: withBg ? 4 : 0,
        borderRadius: 8,
      }}
    >
      <Meter lvl={lvl} segW={segW} segH={segH} />
      <Text style={{ fontSize, fontWeight: '800', color: MAT.col[lvl], fontFamily: fonts.textExtrabold }}>
        {MAT.label[lvl]}
      </Text>
    </View>
  );
}
