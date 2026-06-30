import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAppState } from '../state/AppState';
import { byId } from '../data/bag';
import { MAT, colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';
import { MaturityTag } from '../components/MaturityTag';
import { LevelChip } from '../components/LevelChip';
import { ConsistencyBand } from '../components/ConsistencyBand';
import { TrendBadge } from '../components/TrendBadge';
import { Sparkline } from '../components/Sparkline';

const MATURITY_MSG = [
  'Add tracked shots to start learning this club. Until then we use your manual estimate.',
  'Early estimate. A few rounds of tracking and this becomes a confident read.',
  'Growing confidence. The range is narrowing as you log more shots.',
  'Reliable. Enough tracked shots to recommend this club with confidence.',
  'Highly personalized. This is one of your most trusted clubs.',
];

export function ClubProfileScreen() {
  const app = useAppState();
  const pc = byId(app.selClub);
  const hasData = pc.lvl > 0;
  const basisLabel = pc.basis === 'tracked' ? 'Tracked history' : pc.basis === 'mixed' ? 'Manual + tracked' : 'Manual setup only';
  const basisLabelShort = pc.basis === 'tracked' ? 'Tracked' : pc.basis === 'mixed' ? 'Manual + tracked' : 'Manual';

  const rawShots = !hasData
    ? []
    : [
        { dist: pc.typ + 6, qual: 'Flushed', qc: '#2F8F57', date: 'Jun 22 · Cypress Ridge', ex: false },
        { dist: pc.typ - 2, qual: 'Normal', qc: '#5B5E52', date: 'Jun 22 · Cypress Ridge', ex: false },
        { dist: pc.typ + 1, qual: 'Normal', qc: '#5B5E52', date: 'Jun 14 · Pinehaven', ex: false },
        { dist: pc.low - 14, qual: 'Mishit', qc: '#B5482F', date: 'Jun 14 · Pinehaven', ex: true },
        { dist: pc.typ + 3, qual: 'Normal', qc: '#5B5E52', date: 'Jun 7 · Cypress Ridge', ex: false },
      ];

  const recentShots = rawShots.map((s) => ({
    ...s,
    rowBd: s.ex ? colors.redTint2 : colors.cardBorder,
    op: s.ex ? 0.6 : 1,
    strike: s.ex,
    qual: s.ex ? 'Excluded · mishit' : s.qual,
    qc: s.ex ? colors.redStrong : s.qc,
    act: s.ex ? 'Restore' : 'Exclude',
    actColor: s.ex ? colors.green500 : '#C3BCA8',
  }));

  return (
    <View style={{ paddingBottom: 32 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingTop: 8 }}>
        <Pressable onPress={() => app.go('distances')} style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="back" size={18} color="#3C3E36" />
        </Pressable>
        <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Club profile</Text>
        <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="edit" size={17} color="#3C3E36" />
        </View>
      </View>

      <View style={{ paddingHorizontal: 22, paddingTop: 14, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
        <MaturityTag tag={pc.tag} bg={MAT.bg[pc.lvl]} color={MAT.col[pc.lvl]} size={52} radius={15} fontSize={22} />
        <View>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 28, color: colors.ink, lineHeight: 28 }}>{pc.name}</Text>
          <Text style={{ fontSize: 12.5, color: colors.textMuted, marginTop: 3, fontFamily: fonts.text }}>{pc.cat} · {basisLabelShort}</Text>
        </View>
      </View>

      <View style={{ margin: 16, marginTop: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 22, padding: 18, paddingTop: 18, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.2, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Typical carry</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 58, lineHeight: 54, color: colors.inkStrong }}>{pc.typ}</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}>yds</Text>
            </View>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <View style={{ marginBottom: 5 }}>
              <LevelChip lvl={pc.lvl} withBg={false} segW={7} segH={13} />
            </View>
          </View>
        </View>
        <View style={{ marginTop: 14, backgroundColor: MAT.bg[pc.lvl], borderRadius: 12, padding: 11, paddingHorizontal: 13 }}>
          <Text style={{ fontSize: 12.5, color: '#3C3E36', lineHeight: 17, fontFamily: fonts.text }}>{MATURITY_MSG[pc.lvl]}</Text>
        </View>
      </View>

      {hasData && (
        <>
          <View style={{ marginHorizontal: 16, marginTop: 12, flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 14, paddingHorizontal: 15 }}>
              <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 0.8, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Range</Text>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 21, color: colors.ink, marginTop: 3 }}>{pc.low}–{pc.high}</Text>
              <Text style={{ fontSize: 11.5, color: colors.textMuted, fontFamily: fonts.text }}>±{Math.round((pc.high - pc.low) / 2)} yds spread</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 14, paddingHorizontal: 15 }}>
              <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 0.8, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Tracked</Text>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 21, color: colors.ink, marginTop: 3 }}>{pc.shots}</Text>
              <Text style={{ fontSize: 11.5, color: colors.textMuted, fontFamily: fonts.text }}>shots logged</Text>
            </View>
          </View>

          <View style={{ marginHorizontal: 16, marginTop: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 15, paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: colors.ink, fontFamily: fonts.textExtrabold }}>Consistency band</Text>
              <Text style={{ fontSize: 11.5, color: colors.textMuted, fontFamily: fonts.text }}>95% of shots fall here</Text>
            </View>
            <View style={{ marginTop: 12 }}>
              <ConsistencyBand club={pc} height={30} barHeight={12} />
            </View>
          </View>

          <View style={{ marginHorizontal: 16, marginTop: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 15, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: colors.ink, fontFamily: fonts.textExtrabold }}>30-day trend</Text>
              <View style={{ marginTop: 6 }}>
                <TrendBadge v={pc.trend} />
              </View>
            </View>
            <Sparkline data={[pc.typ - 5, pc.typ - 3, pc.typ - 4, pc.typ - 1, pc.typ, pc.typ + pc.trend]} color={pc.trend < 0 ? colors.redStrong : colors.green300} width={120} height={40} />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 8 }}>
            <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 17, color: colors.ink, textTransform: 'uppercase' }}>Recent shots</Text>
            <Text style={{ fontSize: 11.5, color: colors.textFaint, fontFamily: fonts.text }}>Tap to exclude bad data</Text>
          </View>
          <View style={{ gap: 8, paddingHorizontal: 16 }}>
            {recentShots.map((s, i) => (
              <View key={i} style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: s.rowBd, borderRadius: 13, padding: 11, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12, opacity: s.op }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: s.qc }} />
                <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                  <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 19, color: colors.ink, textDecorationLine: s.strike ? 'line-through' : 'none' }}>{s.dist}</Text>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: colors.textFaint, fontFamily: fonts.textSemibold }}> yd</Text>
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 12.5, fontWeight: '700', color: s.qc, fontFamily: fonts.textBold }}>{s.qual}</Text>
                  <Text style={{ fontSize: 11, color: colors.textFaint, fontFamily: fonts.text }}>{s.date}</Text>
                </View>
                <Text style={{ fontSize: 11, fontWeight: '800', color: s.actColor, fontFamily: fonts.textExtrabold }}>{s.act}</Text>
              </View>
            ))}
          </View>
        </>
      )}

      {!hasData && (
        <View style={{ margin: 16, marginTop: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.chipBorder, borderStyle: 'dashed', borderRadius: 18, padding: 24, paddingHorizontal: 18, alignItems: 'center' }}>
          <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: '#EFEADC', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="chart" size={22} color="#B3AC9B" />
          </View>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 19, color: colors.ink, marginTop: 12 }}>No tracked data yet</Text>
          <Text style={{ fontSize: 13, color: colors.textMuted, marginTop: 5, lineHeight: 18, textAlign: 'center', fontFamily: fonts.text }}>
            We're showing your manual estimate of <Text style={{ fontFamily: fonts.textBold, fontWeight: '700' }}>{pc.typ} yds</Text>. Log a few shots with this club and Fairway IQ will learn its real distance.
          </Text>
          <View style={{ marginTop: 16, backgroundColor: colors.green500, paddingVertical: 11, paddingHorizontal: 18, borderRadius: 13 }}>
            <Text style={{ fontWeight: '800', fontSize: 13.5, color: colors.bg, fontFamily: fonts.textExtrabold }}>Track this club next round</Text>
          </View>
        </View>
      )}

      <View style={{ margin: 16, marginTop: 18, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, overflow: 'hidden' }}>
        <View style={{ padding: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.hairline }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink, fontFamily: fonts.textBold }}>Manual expected distance</Text>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 17, color: colors.green300 }}>{pc.typ} yd</Text>
        </View>
        <View style={{ padding: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink, fontFamily: fonts.textBold }}>Typical shot shape</Text>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}>{pc.shape}</Text>
        </View>
      </View>
    </View>
  );
}
