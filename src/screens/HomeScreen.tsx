import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useAppState } from '../state/AppState';
import { roundTotals, relStr } from '../state/derive';
import { BAG } from '../data/bag';
import { colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';
import { BagDna } from '../components/BagDna';

const INSIGHTS = [
  {
    icon: 'arrowup' as const,
    tint: '#2F8F57',
    tintBg: '#E4F1E8',
    title: 'Your 7 iron is dialed in',
    body: '63 tracked shots tightened it to 160–173 yds. Now a personalized recommendation.',
    clubId: '7i',
  },
  {
    icon: 'gap' as const,
    tint: '#B07A22',
    tintBg: '#F7EECF',
    title: 'Tight gap: 5 Wood & 4 Hybrid',
    body: 'Only 7 yds between them. One long option may be enough.',
    clubId: null,
  },
  {
    icon: 'bolt' as const,
    tint: '#1E4731',
    tintBg: '#E6F1E8',
    title: 'Driver trending +3 yds',
    body: 'Averaging 248 over your last 9 tracked drives this month.',
    clubId: 'DR',
  },
];

const RECENTS = [
  { mon: 'JUN', day: '22', course: 'Cypress Ridge', sub: 'Sea Course · 18 holes', score: 83, rel: '+11', relColor: colors.redStrong },
  { mon: 'JUN', day: '14', course: 'Pinehaven GC', sub: 'Lakes · 18 holes', score: 86, rel: '+14', relColor: colors.redStrong },
  { mon: 'JUN', day: '07', course: 'Cypress Ridge', sub: 'Sea Course · 18 holes', score: 81, rel: '+9', relColor: colors.redStrong },
];

export function HomeScreen() {
  const app = useAppState();
  const T = roundTotals(app.holes);
  const tracked = BAG.filter((c) => c.lvl >= 1).length;
  const reliable = BAG.filter((c) => c.lvl >= 3).length;
  const pct = Math.round((BAG.reduce((a, c) => a + c.lvl, 0) / (BAG.length * 4)) * 100);

  return (
    <View>
      {/* header */}
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Text style={{ fontSize: 13, color: '#7C8071', fontWeight: '600', fontFamily: fonts.textSemibold }}>Good morning</Text>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 27, lineHeight: 28, color: colors.ink }}>Marcus</Text>
        </View>
        <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.green300 }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 18, color: '#EBE3CC' }}>MR</Text>
        </View>
      </View>

      {/* resume round card */}
      <Pressable onPress={() => app.go('live')} style={{ margin: 14, marginTop: 14, marginBottom: 0, borderRadius: 22, overflow: 'hidden' }}>
        <LinearGradient colors={[colors.green400, colors.green800]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={{ padding: 18, paddingTop: 18, paddingBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.gold }} />
            <Text style={{ fontSize: 11.5, fontWeight: '700', letterSpacing: 1.3, color: colors.gold, textTransform: 'uppercase', fontFamily: fonts.textBold }}>Round in progress</Text>
          </View>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 25, color: colors.bg, marginTop: 9 }}>Cypress Ridge</Text>
          <Text style={{ fontSize: 13, color: '#A9BCAB', marginTop: 2, fontFamily: fonts.text }}>Sea Course · Blue tees</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 22, marginTop: 16 }}>
            <View>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 30, color: '#fff', lineHeight: 30 }}>{T.thru}</Text>
              <Text style={{ fontSize: 11, color: '#8FA591', fontWeight: '600', marginTop: 3, fontFamily: fonts.textSemibold }}>THRU</Text>
            </View>
            <View>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 30, color: colors.gold, lineHeight: 30 }}>{relStr(T.rel)}</Text>
              <Text style={{ fontSize: 11, color: '#8FA591', fontWeight: '600', marginTop: 3, fontFamily: fonts.textSemibold }}>SCORE</Text>
            </View>
            <View style={{ marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.gold, paddingVertical: 11, paddingHorizontal: 16, borderRadius: 13 }}>
              <Text style={{ fontWeight: '800', fontSize: 14, color: colors.goldDeep, fontFamily: fonts.textExtrabold }}>Resume</Text>
              <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                <Path d="M9 6l6 6-6 6" stroke={colors.goldDeep} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </View>
        </LinearGradient>
      </Pressable>

      {/* quick actions */}
      <View style={{ flexDirection: 'row', gap: 11, paddingHorizontal: 18, marginTop: 12 }}>
        <Pressable onPress={() => app.go('start')} style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 14, gap: 9 }}>
          <Icon name="flag" size={22} color={colors.green500} />
          <Text style={{ fontWeight: '700', fontSize: 14.5, color: colors.ink, fontFamily: fonts.textBold }}>Start round</Text>
        </Pressable>
        <Pressable onPress={() => app.go('distances')} style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 14, gap: 9 }}>
          <Icon name="bag" size={22} color={colors.green500} />
          <Text style={{ fontWeight: '700', fontSize: 14.5, color: colors.ink, fontFamily: fonts.textBold }}>View bag</Text>
        </Pressable>
      </View>

      {/* bag learning progress */}
      <View style={{ margin: 18, marginTop: 18, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 20, padding: 17, paddingHorizontal: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 17, color: colors.ink, textTransform: 'uppercase' }}>Your bag is learning</Text>
          <View style={{ backgroundColor: colors.greenTint, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: '700', color: colors.green300, fontFamily: fonts.textBold }}>{pct}%</Text>
          </View>
        </View>
        <BagDna />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <Text style={{ fontSize: 12.5, color: colors.textMuted, fontFamily: fonts.text }}>
            {tracked} of {BAG.length} clubs tracked · <Text style={{ color: colors.green300, fontWeight: '700', fontFamily: fonts.textBold }}>{reliable} reliable</Text>
          </Text>
          <Pressable onPress={() => app.go('distances')} style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Text style={{ fontSize: 12.5, fontWeight: '700', color: colors.green500, fontFamily: fonts.textBold }}>Distances</Text>
            <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
              <Path d="M9 6l6 6-6 6" stroke={colors.green500} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        </View>
      </View>

      {/* insights */}
      <View style={{ paddingHorizontal: 22, paddingTop: 24, paddingBottom: 10 }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 18, color: colors.ink, letterSpacing: 0.4, textTransform: 'uppercase' }}>Insights</Text>
      </View>
      <View style={{ gap: 11, paddingHorizontal: 18 }}>
        {INSIGHTS.map((ins, i) => (
          <Pressable
            key={i}
            onPress={() => (ins.clubId ? app.openClub(ins.clubId) : app.go('distances'))}
            style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 18, padding: 15, paddingHorizontal: 16, flexDirection: 'row', gap: 13, alignItems: 'flex-start' }}
          >
            <View style={{ width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: ins.tintBg }}>
              <Icon name={ins.icon} size={20} color={ins.tint} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontWeight: '700', fontSize: 14.5, color: colors.ink, lineHeight: 18, fontFamily: fonts.textBold }}>{ins.title}</Text>
              <Text style={{ fontSize: 12.5, color: colors.textMuted, lineHeight: 17, marginTop: 3, fontFamily: fonts.text }}>{ins.body}</Text>
            </View>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" style={{ marginTop: 10 }}>
              <Path d="M9 6l6 6-6 6" stroke="#C3BCA8" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        ))}
      </View>

      {/* recent rounds */}
      <View style={{ paddingHorizontal: 22, paddingTop: 24, paddingBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 18, color: colors.ink, letterSpacing: 0.4, textTransform: 'uppercase' }}>Recent rounds</Text>
        <Text style={{ fontSize: 12.5, fontWeight: '700', color: colors.green500, fontFamily: fonts.textBold }}>See all</Text>
      </View>
      <View style={{ gap: 9, paddingHorizontal: 18 }}>
        {RECENTS.map((r, i) => (
          <View key={i} style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 15, padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
            <View style={{ width: 40, height: 40, borderRadius: 11, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 9, fontWeight: '700', color: colors.textFaint, letterSpacing: 0.5, textTransform: 'uppercase', fontFamily: fonts.textBold }}>{r.mon}</Text>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 17, color: colors.ink, lineHeight: 18 }}>{r.day}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontWeight: '700', fontSize: 14, color: colors.ink, fontFamily: fonts.textBold }}>{r.course}</Text>
              <Text style={{ fontSize: 11.5, color: colors.textFaint, fontFamily: fonts.text }}>{r.sub}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 21, color: colors.ink, lineHeight: 21 }}>{r.score}</Text>
              <Text style={{ fontSize: 11, fontWeight: '700', color: r.relColor, fontFamily: fonts.textBold }}>{r.rel}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
