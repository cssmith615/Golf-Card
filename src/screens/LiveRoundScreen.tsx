import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { useAppState } from '../state/AppState';
import { recFor, scoreName, scoreColor } from '../state/derive';
import { colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Icon } from '../components/Icon';
import { LevelChip } from '../components/LevelChip';

export function LiveRoundScreen() {
  const app = useAppState();
  const idx = app.curIdx();
  const h = app.holes[idx];
  const sv = h.score == null ? h.par : h.score;
  const isPar3 = h.par === 3;
  const dist = app.distToPin;
  const { rec, alt } = recFor(dist);

  const girBorder = h.gir ? colors.green300 : colors.cardBorder;
  const girBg = h.gir ? colors.greenTint : colors.card;
  const girText = h.gir ? colors.green500 : colors.textMuted;
  const penBorder = h.pen > 0 ? colors.redStrong : colors.cardBorder;
  const penBg = h.pen > 0 ? colors.redTint : colors.card;
  const penText = h.pen > 0 ? colors.redStrong : colors.textMuted;
  const firYesBorder = h.fir === true ? colors.green300 : colors.cardBorder;
  const firYesBg = h.fir === true ? colors.greenTint : colors.card;
  const firYesText = h.fir === true ? colors.green500 : colors.textMuted;
  const firNoBorder = h.fir === false ? '#C99A3A' : colors.cardBorder;
  const firNoBg = h.fir === false ? colors.amberTint : colors.card;
  const firNoText = h.fir === false ? '#9A6B1E' : colors.textMuted;

  const recReason = rec.cat === 'Wedge' ? 'Stock ' + rec.name.toLowerCase() : dist < rec.typ ? 'Smooth swing, take a touch off' : 'Stock full swing';
  const finishLabel = app.holeIdx >= 17 ? 'Finish round' : 'Next hole';
  const onFinish = app.holeIdx >= 17 ? app.finishRound : app.nextHole;

  return (
    <View style={{ paddingBottom: 28 }}>
      <View style={{ margin: 12, marginTop: 6, borderRadius: 24, overflow: 'hidden' }}>
        <LinearGradient colors={[colors.green400, colors.inkStrong]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={{ paddingHorizontal: 18, paddingTop: 16, paddingBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Pressable onPress={() => app.go('home')} style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: 'rgba(255,255,255,.1)', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="back" size={18} color="#DCE6DC" />
            </Pressable>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 11, fontWeight: '700', letterSpacing: 1.2, color: '#8FA591', textTransform: 'uppercase', fontFamily: fonts.textBold }}>Cypress Ridge · Sea</Text>
              <Text style={{ fontSize: 12.5, color: '#C9D6C9', fontWeight: '600', marginTop: 2, fontFamily: fonts.textSemibold }}>
                Par {h.par} · {h.yds} yds · SI {h.si}
              </Text>
            </View>
            <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: 'rgba(255,255,255,.1)', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="dots" size={18} color="#DCE6DC" />
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 10 }}>
            <Pressable onPress={app.prevHole} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.08)', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="back" size={16} color="#9FB29F" />
            </Pressable>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 10.5, fontWeight: '700', letterSpacing: 2, color: '#8FA591', textTransform: 'uppercase', fontFamily: fonts.textBold }}>Hole</Text>
              <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 62, lineHeight: 58, color: colors.bg }}>{h.n}</Text>
            </View>
            <Pressable onPress={app.nextHole} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.08)', alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path d="M9 5l7 7-7 7" stroke="#9FB29F" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </Pressable>
          </View>
        </LinearGradient>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
        <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={8} stroke="#3C6E4A" strokeWidth={1.8} />
          <Circle cx={12} cy={12} r={3.2} stroke="#3C6E4A" strokeWidth={1.8} />
        </Svg>
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 22, color: colors.ink }}>{dist}</Text>
        <Text style={{ fontSize: 12, fontWeight: '700', color: colors.textMuted, letterSpacing: 0.4, fontFamily: fonts.textBold }}>YDS TO PIN</Text>
      </View>

      <Pressable onPress={app.openRec} style={{ margin: 16, marginTop: 14, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.green300, borderRadius: 20, padding: 16, paddingHorizontal: 17 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.green300, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Recommended club</Text>
          <LevelChip lvl={rec.lvl} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginTop: 9 }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 38, lineHeight: 34, color: colors.inkStrong }}>{rec.name}</Text>
          <View style={{ paddingBottom: 4, flexDirection: 'row', alignItems: 'baseline' }}>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 22, color: colors.ink }}>{rec.typ}</Text>
            <Text style={{ fontSize: 12, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}> yd avg</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, paddingTop: 11, borderTopWidth: 1, borderTopColor: colors.hairline }}>
          <Text style={{ fontSize: 12.5, color: '#5B5E52', fontFamily: fonts.text }}>{recReason} · {rec.shots} shots</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Text style={{ fontSize: 12.5, fontWeight: '800', color: colors.green300, fontFamily: fonts.textExtrabold }}>Why this</Text>
            <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
              <Path d="M9 6l6 6-6 6" stroke={colors.green300} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </View>
        </View>
      </Pressable>

      <View style={{ marginHorizontal: 16, marginTop: 10, backgroundColor: '#FBF8F0', borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 16, padding: 12, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 10.5, fontWeight: '800', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', fontFamily: fonts.textExtrabold }}>Alt</Text>
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'baseline' }}>
          <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 19, color: colors.ink }}>{alt.name}</Text>
          <Text style={{ fontSize: 12, fontWeight: '700', color: colors.textMuted, fontFamily: fonts.textBold }}> · {alt.typ} yd</Text>
        </View>
        <LevelChip lvl={alt.lvl} withBg={false} />
      </View>

      <Pressable onPress={app.openSheet} style={{ margin: 16, marginTop: 14, borderRadius: 16, backgroundColor: colors.green500, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
        <Icon name="bag" size={19} color={colors.gold} />
        <Text style={{ fontWeight: '800', fontSize: 15, color: colors.bg, fontFamily: fonts.textExtrabold }}>Log club used</Text>
      </Pressable>

      <View style={{ margin: 16, marginTop: 18, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 22, padding: 18, paddingTop: 18, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <Text style={{ fontFamily: fonts.displaySemibold, fontWeight: '600', fontSize: 16, letterSpacing: 0.4, color: colors.ink, textTransform: 'uppercase' }}>Score this hole</Text>
          <Text style={{ fontSize: 13, fontWeight: '800', color: scoreColor(sv, h.par), fontFamily: fonts.textExtrabold }}>{scoreName(sv, h.par)}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
          <Pressable onPress={app.decScore} style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.cardBorder }}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none"><Path d="M5 12h14" stroke="#3C3E36" strokeWidth={2.6} strokeLinecap="round" /></Svg>
          </Pressable>
          <View style={{ alignItems: 'center', minWidth: 60 }}>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 64, lineHeight: 58, color: colors.inkStrong }}>{sv}</Text>
            <Text style={{ fontSize: 10.5, fontWeight: '700', letterSpacing: 1, color: colors.textFaint, textTransform: 'uppercase', marginTop: 4, fontFamily: fonts.textBold }}>strokes</Text>
          </View>
          <Pressable onPress={app.incScore} style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none"><Path d="M12 5v14M5 12h14" stroke={colors.bg} strokeWidth={2.6} strokeLinecap="round" /></Svg>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.hairline }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: '#3C3E36', fontFamily: fonts.textBold }}>Putts</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Pressable onPress={app.decPutts} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.cardBorder }}>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none"><Path d="M5 12h14" stroke="#3C3E36" strokeWidth={2.6} strokeLinecap="round" /></Svg>
            </Pressable>
            <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 26, color: colors.ink, minWidth: 24, textAlign: 'center' }}>{h.putts}</Text>
            <Pressable onPress={app.incPutts} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.cardBorder }}>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none"><Path d="M12 5v14M5 12h14" stroke="#3C3E36" strokeWidth={2.6} strokeLinecap="round" /></Svg>
            </Pressable>
          </View>
        </View>

        {!isPar3 && (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
            <Pressable onPress={() => app.setFir(true)} style={{ flex: 1, borderRadius: 13, paddingVertical: 11, paddingHorizontal: 6, alignItems: 'center', borderWidth: 1.5, borderColor: firYesBorder, backgroundColor: firYesBg }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: firYesText, fontFamily: fonts.textExtrabold }}>Fairway hit</Text>
            </Pressable>
            <Pressable onPress={() => app.setFir(false)} style={{ flex: 1, borderRadius: 13, paddingVertical: 11, paddingHorizontal: 6, alignItems: 'center', borderWidth: 1.5, borderColor: firNoBorder, backgroundColor: firNoBg }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: firNoText, fontFamily: fonts.textExtrabold }}>Missed fwy</Text>
            </Pressable>
          </View>
        )}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <Pressable onPress={app.toggleGir} style={{ flex: 1, borderRadius: 13, paddingVertical: 11, paddingHorizontal: 6, alignItems: 'center', borderWidth: 1.5, borderColor: girBorder, backgroundColor: girBg }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: girText, fontFamily: fonts.textExtrabold }}>GIR</Text>
            <Text style={{ fontSize: 10, fontWeight: '600', color: colors.textFaint, marginTop: 1, fontFamily: fonts.textSemibold }}>Green in reg</Text>
          </Pressable>
          <Pressable onPress={app.togglePen} style={{ flex: 1, borderRadius: 13, paddingVertical: 11, paddingHorizontal: 6, alignItems: 'center', borderWidth: 1.5, borderColor: penBorder, backgroundColor: penBg }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: penText, fontFamily: fonts.textExtrabold }}>Penalty</Text>
            <Text style={{ fontSize: 10, fontWeight: '600', color: colors.textFaint, marginTop: 1, fontFamily: fonts.textSemibold }}>Hazard / OB</Text>
          </Pressable>
        </View>
      </View>

      <Pressable onPress={onFinish} style={{ margin: 16, marginTop: 16, borderRadius: 16, backgroundColor: colors.gold, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Text style={{ fontWeight: '800', fontSize: 16, color: colors.goldDeep, fontFamily: fonts.textExtrabold }}>{finishLabel}</Text>
        <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
          <Path d="M9 6l6 6-6 6" stroke={colors.goldDeep} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Pressable>
    </View>
  );
}
