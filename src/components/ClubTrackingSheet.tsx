import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useAppState, ShotType, ShotQual } from '../state/AppState';
import { BAG } from '../data/bag';
import { colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';

const SHOT_TYPES: { key: ShotType; label: string }[] = [
  { key: 'full', label: 'Full' },
  { key: 'layup', label: 'Layup' },
  { key: 'punch', label: 'Punch' },
  { key: 'chip', label: 'Chip' },
  { key: 'recovery', label: 'Recovery' },
];

const SHOT_QUALS: { key: ShotQual; label: string; fg: string; bg: string }[] = [
  { key: 'flushed', label: 'Flushed', fg: '#2F8F57', bg: '#E4F1E8' },
  { key: 'normal', label: 'Normal', fg: '#5B5E52', bg: colors.chip },
  { key: 'mishit', label: 'Mishit', fg: colors.redStrong, bg: colors.redTint },
];

export function ClubTrackingSheet() {
  const app = useAppState();
  const h = app.holes[app.curIdx()];

  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 75 }}>
      <Pressable onPress={app.closeSheet} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(18,28,18,.5)' }} />
      <View
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.bg,
          borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 26, maxHeight: '88%',
        }}
      >
        <View style={{ width: 40, height: 5, borderRadius: 5, backgroundColor: colors.chipBorder, alignSelf: 'center', marginBottom: 14, marginTop: 4 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 21, color: colors.ink }}>Log shot · Hole {h.n}</Text>
          <Pressable onPress={app.closeSheet} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#EAE3D0', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="x" size={16} color="#5B5E52" />
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', marginBottom: 9, fontFamily: fonts.textExtrabold }}>
            Club used
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {BAG.map((c) => {
              const sel = app.loggedClub === c.id;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => app.pickClub(c.id)}
                  style={{
                    minWidth: 46, paddingVertical: 8, paddingHorizontal: 10, paddingBottom: 7, borderRadius: 12, alignItems: 'center',
                    borderWidth: 1.5, borderColor: sel ? colors.green500 : colors.cardBorder, backgroundColor: sel ? colors.green500 : colors.card,
                  }}
                >
                  <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 16, color: sel ? colors.bg : colors.ink, lineHeight: 17 }}>{c.tag}</Text>
                  <Text style={{ fontSize: 9, fontWeight: '700', color: sel ? '#A9C3AE' : colors.textFaint, marginTop: 2, fontFamily: fonts.textBold }}>
                    {c.lvl ? c.typ + '' : '—'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', marginTop: 18, marginBottom: 9, fontFamily: fonts.textExtrabold }}>
            Shot type
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {SHOT_TYPES.map((t) => {
              const sel = app.shotType === t.key;
              return (
                <Pressable
                  key={t.key}
                  onPress={() => app.setShot(t.key)}
                  style={{
                    paddingVertical: 9, paddingHorizontal: 14, borderRadius: 11,
                    borderWidth: 1.5, borderColor: sel ? colors.green300 : colors.cardBorder, backgroundColor: sel ? colors.greenTint : colors.card,
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '700', color: sel ? colors.green500 : '#5B5E52', fontFamily: fonts.textBold }}>{t.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 18, marginBottom: 9 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>
              Strike quality{' '}
            </Text>
            <Text style={{ fontWeight: '600', color: colors.textFainter, fontFamily: fonts.textSemibold }}>· optional</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {SHOT_QUALS.map((q) => {
              const sel = app.shotQual === q.key;
              return (
                <Pressable
                  key={q.key}
                  onPress={() => app.setQual(q.key)}
                  style={{
                    flex: 1, paddingVertical: 11, paddingHorizontal: 6, borderRadius: 12, alignItems: 'center',
                    borderWidth: 1.5, borderColor: sel ? q.fg : colors.cardBorder, backgroundColor: sel ? q.bg : colors.card,
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '800', color: sel ? q.fg : colors.textFaint, fontFamily: fonts.textExtrabold }}>{q.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable onPress={app.confirmShot} style={{ marginTop: 20, borderRadius: 16, backgroundColor: colors.green500, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path d="M4 12.5l5 5L20 6.5" stroke={colors.gold} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={{ fontWeight: '800', fontSize: 15, color: colors.bg, fontFamily: fonts.textExtrabold }}>Save shot</Text>
          </Pressable>
          <Text style={{ textAlign: 'center', fontSize: 11.5, color: colors.textFaint, marginTop: 9, fontFamily: fonts.text }}>
            Logged shots sharpen your distance profile over time
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}
