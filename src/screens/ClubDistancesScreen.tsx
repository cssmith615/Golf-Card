import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAppState } from '../state/AppState';
import { BAG, GMIN, GMAX } from '../data/bag';
import { MAT, colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';
import { MaturityTag } from '../components/MaturityTag';
import { LevelChip } from '../components/LevelChip';
import { ConsistencyBand } from '../components/ConsistencyBand';
import { TrendBadge } from '../components/TrendBadge';

const TICKS = [100, 150, 200, 250];

export function ClubDistancesScreen() {
  const app = useAppState();
  const reliable = BAG.filter((c) => c.lvl >= 3).length;

  const sortedBag = [...BAG].sort((a, b) => b.typ - a.typ);
  let tightGap = 0;
  for (let i = 0; i < sortedBag.length - 1; i++) {
    if (sortedBag[i].typ - sortedBag[i + 1].typ <= 8) tightGap++;
  }

  return (
    <View style={{ paddingBottom: 108 }}>
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 4 }}>
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.ink }}>Club Distances</Text>
        <Text style={{ fontSize: 13, color: colors.textMuted, marginTop: 1, fontFamily: fonts.text }}>
          {reliable} of {BAG.length} clubs reliable · carry yards
        </Text>
      </View>

      <View style={{ margin: 16, marginTop: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 12, paddingHorizontal: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {MAT.label.map((label, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <View style={{ width: 9, height: 9, borderRadius: 3, backgroundColor: MAT.col[i] }} />
            <Text style={{ fontSize: 10.5, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}>{label}</Text>
          </View>
        ))}
      </View>

      <View style={{ margin: 16, marginTop: 12, backgroundColor: colors.amberTint, borderWidth: 1, borderColor: colors.amberTintBorder, borderRadius: 14, padding: 12, paddingHorizontal: 14, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Icon name="gap" size={20} color={colors.amberStrong} />
        <Text style={{ fontSize: 12.5, color: colors.amberText, lineHeight: 17, flex: 1, fontFamily: fonts.text }}>
          <Text style={{ fontFamily: fonts.textBold, fontWeight: '700' }}>{tightGap} tight gap detected.</Text> Your 5 Wood and 4 Hybrid sit only 7 yds apart.
        </Text>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 14, height: 16, position: 'relative' }}>
        {TICKS.map((v) => (
          <Text
            key={v}
            style={{ position: 'absolute', top: 0, left: `${((v - GMIN) / (GMAX - GMIN)) * 100}%`, transform: [{ translateX: -10 }], fontSize: 9.5, fontWeight: '700', color: colors.textFainter, fontFamily: fonts.textBold }}
          >
            {v}
          </Text>
        ))}
      </View>

      <View style={{ gap: 9, paddingHorizontal: 16 }}>
        {BAG.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => app.openClub(c.id)}
            style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, paddingTop: 13, paddingHorizontal: 15, paddingBottom: 11 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11 }}>
              <MaturityTag tag={c.tag} bg={MAT.bg[c.lvl]} color={MAT.col[c.lvl]} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontWeight: '700', fontSize: 14.5, color: colors.ink, fontFamily: fonts.textBold }}>{c.name}</Text>
                <View style={{ marginTop: 3 }}>
                  <LevelChip lvl={c.lvl} withBg={false} segW={6} segH={11} fontSize={10.5} />
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
                  <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 25, color: colors.inkStrong, lineHeight: 25 }}>{c.typ}</Text>
                  <Text style={{ fontSize: 10, fontWeight: '700', color: colors.textFaint, fontFamily: fonts.textBold }}>yd</Text>
                </View>
                <View style={{ marginTop: 2 }}>
                  <TrendBadge v={c.trend} />
                </View>
              </View>
            </View>
            <View style={{ marginTop: 10 }}>
              <ConsistencyBand club={c} />
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
