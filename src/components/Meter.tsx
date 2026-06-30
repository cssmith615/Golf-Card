import React from 'react';
import { View } from 'react-native';
import { MAT } from '../theme/colors';

interface MeterProps {
  lvl: 0 | 1 | 2 | 3 | 4;
  segW?: number;
  segH?: number;
}

export function Meter({ lvl, segW = 7, segH = 13 }: MeterProps) {
  const fill = MAT.fill[lvl];
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <View
          key={i}
          style={{
            width: segW,
            height: segH,
            borderRadius: 2,
            backgroundColor: i < fill ? MAT.col[lvl] : '#E2DBC8',
          }}
        />
      ))}
    </View>
  );
}
