import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { useAppState } from '../state/AppState';
import { MAT, colors } from '../theme/colors';
import { fonts } from '../theme/type';

const POST = {
  course: 'Cypress Ridge · Sea Course',
  date: 'Today · 18 holes',
  total: 84,
  rel: '+12',
  front: 42,
  back: 42,
  fir: '8/14',
  gir: '7/18',
  putts: 30,
  pen: 2,
  learn: [
    { tag: '7i', name: '7 Iron', from: 'Reliable', to: 'Personalized', note: '+5 shots · range tightened 2 yds', color: MAT.col[4], badge: 'Leveled up', badgeBg: MAT.bg[4], badgeColor: '#1E6E43' },
    { tag: 'GW', name: 'Gap Wedge', from: 'Early estimate', to: 'Growing', note: '+4 shots tracked this round', color: MAT.col[2], badge: 'Leveled up', badgeBg: MAT.bg[2], badgeColor: '#5E7A2E' },
    { tag: '8i', name: '8 Iron', from: 'Reliable', to: 'Reliable', note: 'Average nudged 155 → 156 yds', color: MAT.col[3], badge: 'Refined', badgeBg: MAT.bg[0], badgeColor: '#8A8670' },
  ],
  readinessReady: 9,
  readinessTotal: 14,
  readinessNew: 1,
  readinessPct: '64%',
  focus: [
    { title: 'Tighten 50–90 yd wedges', body: 'Your Sand & Lob wedges still vary ±9 yds.' },
    { title: 'Log 6 more Lob Wedge shots', body: 'Then it unlocks a reliable recommendation.' },
  ],
};

const STAT_CARDS = [
  { label: 'FAIRWAYS', value: POST.fir },
  { label: 'GREENS', value: POST.gir },
  { label: 'PUTTS', value: String(POST.putts) },
  { label: 'PENALTIES', value: String(POST.pen) },
];

export function PostRoundScreen() {
  const app = useAppState();

  return (
    <View style={{ paddingBottom: 32 }}>
      <View style={{ margin: 12, marginTop: 6, borderRadius: 24, overflow: 'hidden' }}>
        <LinearGradient colors={[colors.green400, colors.inkStrong]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path d="M4 12.5l5 5L20 6.5" stroke={colors.gold} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.3, color: colors.gold, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Round complete</Text>
          </View>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 23, color: colors.bg, marginTop: 9 }}>{POST.course}</Text>
          <Text style={{ fontSize: 12.5, color: '#A9BCAB', fontFamily: fonts.text }}>{POST.date}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 16, marginTop: 14 }}>
            <View>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 54, color: '#fff', lineHeight: 46 }}>{POST.total}</Text>
              <Text style={{ fontSize: 11, color: '#8FA591', fontWeight: '700', marginTop: 4, fontFamily: fonts.textBold }}>GROSS SCORE</Text>
            </View>
            <View style={{ gap: 7, paddingBottom: 2 }}>
              <View style={{ backgroundColor: colors.gold, alignSelf: 'flex-start', paddingHorizontal: 11, paddingVertical: 4, borderRadius: 9 }}>
                <Text style={{ color: colors.goldDeep, fontWeight: '800', fontSize: 15, fontFamily: fonts.textExtrabold }}>{POST.rel}</Text>
              </View>
              <Text style={{ fontSize: 12, color: '#C9D6C9', fontFamily: fonts.text }}>Out {POST.front} · In {POST.back}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 12, flexDirection: 'row', gap: 8 }}>
        {STAT_CARDS.map((s) => (
          <View key={s.label} style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 14, paddingVertical: 11, paddingHorizontal: 8, alignItems: 'center' }}>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 18, color: colors.ink }}>{s.value}</Text>
            <Text style={{ fontSize: 10, fontWeight: '700', color: colors.textFaint, letterSpacing: 0.3, marginTop: 2, fontFamily: fonts.textBold }}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 22, paddingTop: 24, paddingBottom: 10 }}>
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke={colors.green300} strokeWidth={1.8} strokeLinejoin="round" />
        </Svg>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 18, color: colors.ink, textTransform: 'uppercase' }}>What your bag learned</Text>
      </View>
      <View style={{ gap: 10, paddingHorizontal: 16 }}>
        {POST.learn.map((l, i) => (
          <View key={i} style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 14, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: l.badgeBg, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 17, color: l.color }}>{l.tag}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontWeight: '700', fontSize: 14.5, color: colors.ink, fontFamily: fonts.textBold }}>{l.name}</Text>
                <View style={{ backgroundColor: l.badgeBg, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6 }}>
                  <Text style={{ fontSize: 10, fontWeight: '800', color: l.badgeColor, letterSpacing: 0.3, fontFamily: fonts.textExtrabold }}>{l.badge}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <Text style={{ fontSize: 11.5, color: colors.textFaint, fontFamily: fonts.text }}>{l.from}</Text>
                <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                  <Path d="M5 12h14M13 6l6 6-6 6" stroke="#B7B2A0" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
                <Text style={{ fontSize: 11.5, fontWeight: '800', color: l.color, fontFamily: fonts.textExtrabold }}>{l.to}</Text>
              </View>
              <Text style={{ fontSize: 11.5, color: colors.textMuted, marginTop: 4, fontFamily: fonts.text }}>{l.note}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ margin: 16, marginTop: 18, borderRadius: 18, overflow: 'hidden' }}>
        <LinearGradient colors={[colors.green500, '#16361F']} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={{ padding: 17, paddingHorizontal: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.2, color: '#9DB6A2', textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Recommendation readiness</Text>
            <View style={{ backgroundColor: colors.gold, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 7 }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: colors.goldDeep, fontFamily: fonts.textExtrabold }}>+{POST.readinessNew} new</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 34, color: '#fff' }}>{POST.readinessReady}</Text>
            <Text style={{ fontSize: 14, color: '#A9BCAB', fontFamily: fonts.text }}>of {POST.readinessTotal} clubs ready to recommend from</Text>
          </View>
          <View style={{ height: 7, borderRadius: 5, backgroundColor: 'rgba(255,255,255,.14)', marginTop: 12, overflow: 'hidden' }}>
            <View style={{ height: '100%', width: POST.readinessPct as `${number}%`, backgroundColor: colors.gold, borderRadius: 5 }} />
          </View>
        </LinearGradient>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 22, paddingTop: 24, paddingBottom: 10 }}>
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={8} stroke={colors.amberStrong} strokeWidth={1.8} />
          <Circle cx={12} cy={12} r={3.2} stroke={colors.amberStrong} strokeWidth={1.8} />
        </Svg>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 18, color: colors.ink, textTransform: 'uppercase' }}>Focus next</Text>
      </View>
      <View style={{ gap: 9, paddingHorizontal: 16 }}>
        {POST.focus.map((f, i) => (
          <View key={i} style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 15, padding: 13, paddingHorizontal: 15 }}>
            <Text style={{ fontWeight: '700', fontSize: 13.5, color: colors.ink, fontFamily: fonts.textBold }}>{f.title}</Text>
            <Text style={{ fontSize: 12, color: colors.textMuted, marginTop: 3, lineHeight: 16, fontFamily: fonts.text }}>{f.body}</Text>
          </View>
        ))}
      </View>

      <Pressable onPress={() => app.go('home')} style={{ margin: 16, marginTop: 20, borderRadius: 16, backgroundColor: colors.green500, padding: 16, alignItems: 'center' }}>
        <Text style={{ fontWeight: '800', fontSize: 15, color: colors.bg, fontFamily: fonts.textExtrabold }}>Back to home</Text>
      </Pressable>
    </View>
  );
}
