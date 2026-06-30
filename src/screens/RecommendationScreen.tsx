import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useAppState } from '../state/AppState';
import { recFor } from '../state/derive';
import { colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';
import { LevelChip } from '../components/LevelChip';
import { ConsistencyBand } from '../components/ConsistencyBand';

export function RecommendationScreen() {
  const app = useAppState();
  const dist = app.distToPin;
  const { rec: rc, alt: ra } = recFor(dist);

  const delta = rc.typ - dist;
  const deltaLabel = delta >= 0 ? `+${delta} yd cushion` : `${dist - rc.typ} yd short`;

  const basis = [
    { k: 'Tracked shots', v: rc.shots + ' logged', strong: true },
    { k: 'Recent form', v: `Last 5 within ${rc.low}–${rc.high} yds`, strong: true },
    { k: 'Carry vs pin', v: `${rc.typ} avg → ${dist} to pin`, strong: false },
    { k: 'Conditions', v: 'Calm, flat lie · manual', strong: false },
  ];

  const evidence = [
    { dist: rc.typ + 5, qual: 'Flushed', qc: '#2F8F57' },
    { dist: rc.typ - 3, qual: 'Normal', qc: '#5B5E52' },
    { dist: rc.typ + 1, qual: 'Normal', qc: '#5B5E52' },
    { dist: rc.typ + 2, qual: 'Normal', qc: '#5B5E52' },
  ];

  return (
    <View style={{ paddingBottom: 32 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingTop: 8 }}>
        <Pressable onPress={() => app.go('live')} style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="back" size={18} color="#3C3E36" />
        </Pressable>
        <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Recommendation</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={{ margin: 16, marginTop: 12, backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: colors.green300, borderRadius: 22, padding: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.green300, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Recommended for {dist} yds</Text>
          <LevelChip lvl={rc.lvl} />
        </View>
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 46, color: colors.inkStrong, lineHeight: 44, marginTop: 8 }}>{rc.name}</Text>
        <View style={{ flexDirection: 'row', gap: 22, marginTop: 16 }}>
          <View>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.ink, lineHeight: 28 }}>{dist}</Text>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textFaint, marginTop: 3, fontFamily: fonts.textBold }}>YDS TO PIN</Text>
          </View>
          <View style={{ width: 1, backgroundColor: '#EAE3D2' }} />
          <View>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.green300, lineHeight: 28 }}>{rc.typ}</Text>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textFaint, marginTop: 3, fontFamily: fonts.textBold }}>AVG CARRY</Text>
          </View>
          <View>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.ink, lineHeight: 28 }}>{rc.shots}</Text>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textFaint, marginTop: 3, fontFamily: fonts.textBold }}>TRACKED</Text>
          </View>
        </View>
        <View style={{ marginTop: 14, backgroundColor: colors.greenTint, borderRadius: 11, paddingVertical: 9, paddingHorizontal: 12, alignSelf: 'flex-start' }}>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: colors.green500, fontFamily: fonts.textBold }}>{deltaLabel} over the flag</Text>
        </View>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 15, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 12.5, fontWeight: '800', color: colors.ink, fontFamily: fonts.textExtrabold }}>Where this club lands</Text>
          <Text style={{ fontSize: 11.5, color: colors.textMuted, fontFamily: fonts.text }}>{rc.low}–{rc.high} yds</Text>
        </View>
        <View style={{ marginTop: 12 }}>
          <ConsistencyBand club={rc} height={34} barHeight={14} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 8 }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 17, color: colors.ink, textTransform: 'uppercase' }}>What we used</Text>
        <Pressable onPress={() => app.openDrawer('confidence')} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="info" size={15} color={colors.green300} />
          <Text style={{ fontSize: 12, fontWeight: '800', color: colors.green300, fontFamily: fonts.textExtrabold }}>How confidence works</Text>
        </Pressable>
      </View>
      <View style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, marginHorizontal: 16, overflow: 'hidden' }}>
        {basis.map((d, i) => (
          <View key={i} style={{ padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: i === basis.length - 1 ? 0 : 1, borderBottomColor: colors.hairline2 }}>
            <View style={{ width: 22, height: 22, borderRadius: 7, backgroundColor: d.strong ? MAT_STRONG_BG : MAT_WEAK_BG, alignItems: 'center', justifyContent: 'center' }}>
              {d.strong ? (
                <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                  <Path d="M4 12.5l5 5L20 6.5" stroke="#1E6E43" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              ) : (
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#B3AC9B' }} />
              )}
            </View>
            <Text style={{ flex: 1, fontSize: 13, fontWeight: '700', color: colors.ink, fontFamily: fonts.textBold }}>{d.k}</Text>
            <Text style={{ fontSize: 12.5, color: colors.textMuted, textAlign: 'right', fontFamily: fonts.text }}>{d.v}</Text>
          </View>
        ))}
      </View>

      <View style={{ margin: 16, marginTop: 18, backgroundColor: '#FBF8F0', borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 15, paddingHorizontal: 16 }}>
        <Text style={{ fontSize: 10.5, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>If you're between clubs</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 9 }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 22, color: colors.ink }}>{ra.name}</Text>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}>{ra.typ} yd avg</Text>
        </View>
        <Text style={{ fontSize: 12.5, color: colors.textMuted, marginTop: 5, lineHeight: 17, fontFamily: fonts.text }}>If the wind is into you or the pin is back.</Text>
      </View>

      <View style={{ paddingHorizontal: 22, paddingTop: 22, paddingBottom: 8 }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 17, color: colors.ink, textTransform: 'uppercase' }}>Recent {rc.name} shots</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16 }}>
        {evidence.map((e, i) => (
          <View key={i} style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 13, padding: 12, paddingHorizontal: 6, alignItems: 'center' }}>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 20, color: colors.ink }}>{e.dist}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: e.qc }} />
              <Text style={{ fontSize: 10, fontWeight: '700', color: colors.textFaint, fontFamily: fonts.textBold }}>{e.qual}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const MAT_STRONG_BG = '#E0EFE5';
const MAT_WEAK_BG = '#EFEADC';
