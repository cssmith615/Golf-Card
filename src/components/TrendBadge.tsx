import React from 'react';
import { View, Text } from 'react-native';
import { fonts } from '../theme/type';

export function TrendBadge({ v }: { v: number }) {
  const up = v > 0;
  const flat = v === 0;
  const col = flat ? '#9A9A8C' : up ? '#2F8F57' : '#B5482F';
  const arrow = flat ? '–' : up ? '▲' : '▼';
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      {!flat && <Text style={{ fontSize: 8, color: col, fontFamily: fonts.textBold }}>{arrow}</Text>}
      <Text style={{ fontSize: 11.5, fontWeight: '700', color: col, fontFamily: fonts.textBold }}>
        {flat ? 'steady' : (up ? '+' : '−') + Math.abs(v) + 'y'}
      </Text>
    </View>
  );
}
