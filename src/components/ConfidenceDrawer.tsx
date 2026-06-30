import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useAppState } from '../state/AppState';
import { MAT, colors } from '../theme/colors';
import { fonts } from '../theme/type';
import { Meter } from './Meter';

export function ConfidenceDrawer() {
  const app = useAppState();

  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 78 }}>
      <Pressable onPress={app.closeDrawer} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(18,28,18,.5)' }} />
      <View
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.bg,
          borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 28, maxHeight: '86%',
        }}
      >
        <View style={{ width: 40, height: 5, borderRadius: 5, backgroundColor: colors.chipBorder, alignSelf: 'center', marginBottom: 16, marginTop: 4 }} />
        <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 23, color: colors.ink }}>How confidence is built</Text>
        <Text style={{ fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18, fontFamily: fonts.text }}>
          Every club moves through five stages as you track more shots. We only recommend from clubs we actually trust — and we always tell you why.
        </Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ gap: 9, marginTop: 18 }}>
            {MAT.label.map((label, i) => (
              <View key={i} style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 15, padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
                <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: MAT.bg[i], alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: fonts.display, fontWeight: '700', fontSize: 16, color: MAT.col[i] }}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
                    <Text style={{ fontWeight: '800', fontSize: 14, color: MAT.col[i], fontFamily: fonts.textExtrabold }}>{label}</Text>
                    <Meter lvl={i as 0 | 1 | 2 | 3 | 4} segW={8} segH={13} />
                  </View>
                  <Text style={{ fontSize: 12, color: colors.textMuted, lineHeight: 16, marginTop: 3, fontFamily: fonts.text }}>{MAT.desc[i]}</Text>
                </View>
              </View>
            ))}
          </View>
          <Pressable onPress={app.closeDrawer} style={{ marginTop: 18, borderRadius: 15, backgroundColor: colors.green500, padding: 15, alignItems: 'center' }}>
            <Text style={{ fontWeight: '800', fontSize: 14.5, color: colors.bg, fontFamily: fonts.textExtrabold }}>Got it</Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}
