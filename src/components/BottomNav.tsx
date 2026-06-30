import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Icon, IconName } from './Icon';
import { useAppState } from '../state/AppState';
import { roundTotals } from '../state/derive';
import { fonts } from '../theme/type';

interface NavTabProps {
  label: string;
  icon: IconName;
  active: boolean;
  onPress: () => void;
}

function NavTab({ label, icon, active, onPress }: NavTabProps) {
  const color = active ? '#1E4731' : '#A7A593';
  return (
    <Pressable onPress={onPress} style={{ flex: 1, alignItems: 'center', gap: 3 }}>
      <Icon name={icon} size={21} color={color} />
      <Text style={{ fontSize: 10, fontWeight: '700', color, fontFamily: fonts.textBold }}>{label}</Text>
    </Pressable>
  );
}

export function BottomNav() {
  const app = useAppState();
  const T = roundTotals(app.holes);

  return (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 88,
        alignItems: 'center',
        pointerEvents: 'box-none',
      }}
    >
      <View
        style={{
          marginTop: 8,
          width: 336,
          maxWidth: '92%',
          height: 62,
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E6DFCD',
          borderRadius: 22,
          shadowColor: 'rgba(30,45,30,1)',
          shadowOpacity: 0.14,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 10 },
          elevation: 8,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
          justifyContent: 'space-between',
        }}
      >
        <NavTab label="Home" icon="home" active={app.tab === 'home'} onPress={() => app.go('home')} />
        <NavTab label="Bag" icon="bag" active={app.tab === 'bag'} onPress={() => app.go('distances')} />
        <Pressable
          onPress={() => app.go(T.thru > 0 && T.thru < 18 ? 'live' : 'start')}
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            backgroundColor: '#1A3D28',
            alignItems: 'center',
            justifyContent: 'center',
            marginHorizontal: 4,
          }}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M5 4.5l13 7.5-13 7.5V4.5Z" fill="#E0B341" stroke="#E0B341" strokeWidth={1.5} strokeLinejoin="round" />
          </Svg>
        </Pressable>
        <NavTab label="Stats" icon="chart" active={app.tab === 'stats'} onPress={() => app.go('stats')} />
        <NavTab label="You" icon="target" active={app.tab === 'you'} onPress={() => {}} />
      </View>
    </View>
  );
}
