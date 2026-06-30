import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useAppState } from '../state/AppState';
import { colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';

const TEE_COLORS: Record<string, string> = { Black: '#23241F', Blue: '#3F6FA8', White: '#C9C2AE', Gold: '#E0B341' };
const TEES = ['Black', 'Blue', 'White', 'Gold'];
const FORMATS = ['Stroke', 'Stableford', 'Match'];

export function StartRoundScreen() {
  const app = useAppState();

  return (
    <View style={{ paddingBottom: 32 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingTop: 8 }}>
        <Pressable onPress={() => app.go('home')} style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="back" size={18} color="#3C3E36" />
        </Pressable>
        <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>New round</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={{ paddingHorizontal: 22, paddingTop: 14 }}>
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 30, color: colors.ink }}>Set up your round</Text>
      </View>

      <View style={{ margin: 16, marginTop: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="flag" size={24} color={colors.gold} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 21, color: colors.ink }}>Cypress Ridge</Text>
          <Text style={{ fontSize: 12, color: colors.textMuted, fontFamily: fonts.text }}>Sea Course · Pebble Coast, CA</Text>
        </View>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
          <Path d="M9 6l6 6-6 6" stroke="#C3BCA8" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </View>

      <Text style={{ paddingHorizontal: 22, paddingTop: 20, paddingBottom: 9, fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>
        Tees · Par 72 · 6,512 yds
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16 }}>
        {TEES.map((t) => {
          const sel = app.tee === t;
          return (
            <Pressable
              key={t}
              onPress={() => app.setTee(t)}
              style={{
                flex: 1, paddingVertical: 11, paddingHorizontal: 6, borderRadius: 13, alignItems: 'center', gap: 6,
                borderWidth: 1.5, borderColor: sel ? colors.green500 : colors.cardBorder, backgroundColor: sel ? colors.greenTint : colors.card,
              }}
            >
              <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: TEE_COLORS[t], borderWidth: 1, borderColor: 'rgba(0,0,0,.12)' }} />
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: sel ? colors.green500 : '#5B5E52', fontFamily: fonts.textExtrabold }}>{t}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={{ paddingHorizontal: 22, paddingTop: 20, paddingBottom: 9, fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>
        Format
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16 }}>
        {FORMATS.map((f) => {
          const sel = app.format === f;
          return (
            <Pressable
              key={f}
              onPress={() => app.setFormat(f)}
              style={{
                flex: 1, paddingVertical: 12, paddingHorizontal: 6, borderRadius: 13, alignItems: 'center',
                borderWidth: 1.5, borderColor: sel ? colors.green500 : colors.cardBorder, backgroundColor: sel ? colors.greenTint : colors.card,
              }}
            >
              <Text style={{ fontSize: 13.5, fontWeight: '800', color: sel ? colors.green500 : '#5B5E52', fontFamily: fonts.textExtrabold }}>{f}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={{ paddingHorizontal: 22, paddingTop: 20, paddingBottom: 9, fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>
        Players
      </Text>
      <View style={{ marginHorizontal: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, overflow: 'hidden' }}>
        <View style={{ padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: colors.hairline2 }}>
          <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#EBE3CC', fontFamily: fonts.display, fontWeight: '700', fontSize: 15 }}>MR</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', fontSize: 14, color: colors.ink, fontFamily: fonts.textBold }}>Marcus Reyes</Text>
            <Text style={{ fontSize: 11.5, color: colors.textFaint, fontFamily: fonts.text }}>You · 12.4 hcp</Text>
          </View>
          <View style={{ backgroundColor: colors.greenTint, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: colors.green300, fontFamily: fonts.textExtrabold }}>Host</Text>
          </View>
        </View>
        <Pressable style={{ padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, borderColor: '#C3BCA8', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" size={18} color={colors.green300} />
          </View>
          <Text style={{ fontWeight: '700', fontSize: 14, color: colors.green300, fontFamily: fonts.textBold }}>Add playing partner</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={app.toggleTrack}
        style={{ margin: 16, marginTop: 18, backgroundColor: colors.green600, borderRadius: 18, padding: 16, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 14 }}
      >
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(224,179,65,.16)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bag" size={22} color={colors.gold} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '800', fontSize: 14.5, color: colors.bg, fontFamily: fonts.textExtrabold }}>Track clubs this round</Text>
          <Text style={{ fontSize: 12, color: '#A9BCAB', marginTop: 2, lineHeight: 16, fontFamily: fonts.text }}>Log the club on each shot to sharpen your distances</Text>
        </View>
        <View style={{ width: 46, height: 27, borderRadius: 14, backgroundColor: app.trackClubs ? colors.green300 : colors.chipBorder, justifyContent: 'center' }}>
          <View style={{ position: 'absolute', top: 3, left: app.trackClubs ? 22 : 3, width: 21, height: 21, borderRadius: 11, backgroundColor: '#fff' }} />
        </View>
      </Pressable>

      <Pressable
        onPress={() => app.go('live')}
        style={{ margin: 16, marginTop: 18, borderRadius: 16, backgroundColor: colors.gold, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }}
      >
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path d="M5 4.5l13 7.5-13 7.5V4.5Z" fill={colors.goldDeep} stroke={colors.goldDeep} strokeWidth={1.5} strokeLinejoin="round" />
        </Svg>
        <Text style={{ fontWeight: '800', fontSize: 16, color: colors.goldDeep, fontFamily: fonts.textExtrabold }}>Start round</Text>
      </Pressable>
    </View>
  );
}
