import React from 'react';
import { View } from 'react-native';
import { BAG } from '../data/bag';
import { MAT } from '../theme/colors';

// "Your bag is learning" mini bar-chart — one bar per club, height by typical carry.
export function BagDna() {
  const mx = 268;
  const mn = 79;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 50, marginTop: 14 }}>
      {BAG.map((c) => {
        const hgt = 14 + ((c.typ - mn) / (mx - mn)) * 32;
        return (
          <View
            key={c.id}
            style={{
              flex: 1,
              height: hgt,
              borderRadius: 3,
              backgroundColor: MAT.col[c.lvl],
              opacity: c.lvl === 0 ? 0.4 : 0.92,
            }}
          />
        );
      })}
    </View>
  );
}
