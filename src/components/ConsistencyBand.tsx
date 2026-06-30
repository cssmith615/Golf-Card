import React from 'react';
import { View } from 'react-native';
import { GMIN, GMAX, Club } from '../data/bag';
import { MAT } from '../theme/colors';

interface BandProps {
  club: Pick<Club, 'lvl' | 'low' | 'high' | 'typ'>;
  height?: number;
  barHeight?: number;
  color?: string;
}

function leftPct(v: number): `${number}%` {
  return `${((v - GMIN) / (GMAX - GMIN)) * 100}%`;
}

export function ConsistencyBand({ club: c, height = 18, barHeight = 8, color }: BandProps) {
  const col = color || MAT.col[c.lvl];

  if (c.lvl === 0 || !c.low) {
    return (
      <View style={{ position: 'relative', height, width: '100%' }}>
        <View
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: 0,
            borderTopWidth: 2,
            borderTopColor: '#E0D9C6',
            borderStyle: 'dashed',
            transform: [{ translateY: -1 }],
          }}
        />
        <View
          style={{
            position: 'absolute',
            top: '50%',
            left: leftPct(c.typ),
            width: 9,
            height: 9,
            marginLeft: -4.5,
            marginTop: -4.5,
            borderRadius: 5,
            borderWidth: 2,
            borderColor: '#B3AC9B',
            borderStyle: 'dashed',
            backgroundColor: '#F4F0E6',
          }}
        />
      </View>
    );
  }

  const rangeWidth = `${((c.high - c.low) / (GMAX - GMIN)) * 100}%` as const;

  return (
    <View style={{ position: 'relative', height, width: '100%' }}>
      <View
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: 2,
          marginTop: -1,
          backgroundColor: '#EAE3D2',
          borderRadius: 2,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: '50%',
          left: leftPct(c.low),
          width: rangeWidth,
          height: barHeight,
          marginTop: -barHeight / 2,
          borderRadius: 6,
          backgroundColor: col,
          opacity: 0.28,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: '50%',
          left: leftPct(c.typ),
          width: 3,
          height: barHeight + 8,
          marginLeft: -1.5,
          marginTop: -(barHeight + 8) / 2,
          borderRadius: 2,
          backgroundColor: col,
        }}
      />
    </View>
  );
}
