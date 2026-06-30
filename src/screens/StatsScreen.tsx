import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAppState } from '../state/AppState';
import { BAG } from '../data/bag';
import { MAT, colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { MaturityTag } from '../components/MaturityTag';
import { LevelChip } from '../components/LevelChip';
import { Sparkline } from '../components/Sparkline';

const RANGES: Record<5 | 10 | 20, { avg: number; fir: number; gir: number; putts: number; pen: number; trend: number[] }> = {
  5: { avg: 84.6, fir: 52, gir: 39, putts: 31.1, pen: 1.4, trend: [88, 86, 85, 84, 84] },
  10: { avg: 85.9, fir: 49, gir: 36, putts: 31.6, pen: 1.7, trend: [89, 88, 87, 86, 86, 85] },
  20: { avg: 86.7, fir: 47, gir: 34, putts: 31.9, pen: 1.9, trend: [91, 90, 89, 88, 87, 86, 86, 87] },
};

const SCORING_MIX = [
  { label: 'Eagles', v: 1, c: '#1E6E43' },
  { label: 'Birdies', v: 9, c: '#3C9460' },
  { label: 'Pars', v: 38, c: '#86A85B' },
  { label: 'Bogeys', v: 41, c: '#C99A3A' },
  { label: 'Doubles+', v: 11, c: '#B5482F' },
];
const MIX_MAX = 41;

export function StatsScreen() {
  const app = useAppState();
  const rng = RANGES[app.statsRange];
  const consistent = BAG.filter((c) => c.lvl >= 3).slice(0, 3);
  const needWork = BAG.filter((c) => c.lvl > 0 && c.lvl <= 2).slice(0, 2);

  return (
    <View style={{ paddingBottom: 108 }}>
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 4 }}>
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.ink }}>Stats &amp; Trends</Text>
        <Text style={{ fontSize: 13, color: colors.textMuted, marginTop: 1, fontFamily: fonts.text }}>Your game, measured</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 7, paddingHorizontal: 16, paddingTop: 12 }}>
        {[5, 10, 20].map((n) => {
          const sel = app.statsRange === n;
          return (
            <Pressable
              key={n}
              onPress={() => app.setRange(n as 5 | 10 | 20)}
              style={{ flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: sel ? colors.green500 : colors.cardBorder, backgroundColor: sel ? colors.green500 : colors.card }}
            >
              <Text style={{ fontSize: 13, fontWeight: '800', color: sel ? colors.bg : colors.textMuted, fontFamily: fonts.textExtrabold }}>Last {n}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ margin: 16, marginTop: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 20, padding: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.2, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Scoring average</Text>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 50, lineHeight: 46, color: colors.inkStrong, marginTop: 5 }}>{rng.avg}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Sparkline data={rng.trend} color={colors.green300} width={130} height={44} />
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: '#2F8F57', marginTop: 5, fontFamily: fonts.textExtrabold }}>▼ trending down</Text>
          </View>
        </View>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
        {[
          { label: 'Fairways', value: `${rng.fir}%` },
          { label: 'Greens in reg', value: `${rng.gir}%` },
          { label: 'Putts / round', value: `${rng.putts}` },
          { label: 'Penalties', value: `${rng.pen}` },
        ].map((s) => (
          <View key={s.label} style={{ width: '48%', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 15, paddingHorizontal: 16 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 0.6, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>{s.label}</Text>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 26, color: colors.ink, marginTop: 3 }}>{s.value}</Text>
          </View>
        ))}
      </View>

      <View style={{ margin: 16, marginTop: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 18, padding: 16, paddingHorizontal: 17 }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 16, color: colors.ink, textTransform: 'uppercase' }}>Scoring mix</Text>
        <View style={{ gap: 9, marginTop: 13 }}>
          {SCORING_MIX.map((sd) => (
            <View key={sd.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 11 }}>
              <Text style={{ width: 62, fontSize: 12, fontWeight: '700', color: '#5B5E52', fontFamily: fonts.textBold }}>{sd.label}</Text>
              <View style={{ flex: 1, height: 11, backgroundColor: '#F1ECDE', borderRadius: 6, overflow: 'hidden' }}>
                <View style={{ height: '100%', width: `${(sd.v / MIX_MAX) * 100}%`, backgroundColor: sd.c, borderRadius: 6 }} />
              </View>
              <Text style={{ width: 22, textAlign: 'right', fontFamily: fonts.display, fontWeight: '700', fontSize: 15, color: colors.ink }}>{sd.v}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ paddingHorizontal: 22, paddingTop: 22, paddingBottom: 8 }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 17, color: colors.ink, textTransform: 'uppercase' }}>Club consistency</Text>
      </View>
      <View style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, marginHorizontal: 16, overflow: 'hidden' }}>
        {consistent.map((c, i) => (
          <Pressable
            key={c.id}
            onPress={() => app.openClub(c.id)}
            style={{ padding: 12, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: i === consistent.length - 1 ? 0 : 1, borderBottomColor: colors.hairline2 }}
          >
            <MaturityTag tag={c.tag} bg={MAT.bg[c.lvl]} color={MAT.col[c.lvl]} size={34} radius={10} fontSize={15} />
            <Text style={{ flex: 1, fontSize: 13.5, fontWeight: '700', color: colors.ink, fontFamily: fonts.textBold }}>{c.name}</Text>
            <LevelChip lvl={c.lvl} withBg={false} segW={6} segH={11} />
            <Text style={{ fontSize: 12, fontWeight: '700', color: colors.green300, width: 54, textAlign: 'right', fontFamily: fonts.textBold }}>
              ±{Math.round((c.high - c.low) / 2)} yd
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={{ margin: 16, marginTop: 14, backgroundColor: colors.amberTint, borderWidth: 1, borderColor: colors.amberTintBorder, borderRadius: 16, padding: 14, paddingHorizontal: 16 }}>
        <Text style={{ fontSize: 12.5, fontWeight: '800', color: colors.amberText, fontFamily: fonts.textExtrabold }}>Could tighten up</Text>
        <View style={{ gap: 9, marginTop: 10 }}>
          {needWork.map((c) => (
            <Pressable key={c.id} onPress={() => app.openClub(c.id)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 14, color: colors.ink, width: 34 }}>{c.tag}</Text>
              <Text style={{ flex: 1, fontSize: 12.5, color: colors.amberText, fontFamily: fonts.text }}>
                {c.name} varies ±{Math.round((c.high - c.low) / 2)} yd
              </Text>
              <Text style={{ fontSize: 11.5, fontWeight: '800', color: colors.amberStrong, fontFamily: fonts.textExtrabold }}>{MAT.label[c.lvl]}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
