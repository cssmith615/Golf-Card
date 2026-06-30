import React, { useEffect, useRef } from 'react';
import { View, ScrollView, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAppState } from './state/AppState';
import { colors } from './theme/colors';
import { BottomNav } from './components/BottomNav';
import { ClubTrackingSheet } from './components/ClubTrackingSheet';
import { ConfidenceDrawer } from './components/ConfidenceDrawer';

import { HomeScreen } from './screens/HomeScreen';
import { StartRoundScreen } from './screens/StartRoundScreen';
import { LiveRoundScreen } from './screens/LiveRoundScreen';
import { ClubDistancesScreen } from './screens/ClubDistancesScreen';
import { ClubProfileScreen } from './screens/ClubProfileScreen';
import { PostRoundScreen } from './screens/PostRoundScreen';
import { RecommendationScreen } from './screens/RecommendationScreen';
import { StatsScreen } from './screens/StatsScreen';

const SHOW_NAV: Record<string, boolean> = {
  home: true,
  distances: true,
  stats: true,
};

export function AppShell() {
  const app = useAppState();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [app.screen, app.holeIdx]);

  const showNav = !!SHOW_NAV[app.screen];

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: showNav ? 108 : 0 }}
        showsVerticalScrollIndicator={false}
      >
        {app.screen === 'home' && <HomeScreen />}
        {app.screen === 'start' && <StartRoundScreen />}
        {app.screen === 'live' && <LiveRoundScreen />}
        {app.screen === 'distances' && <ClubDistancesScreen />}
        {app.screen === 'profile' && <ClubProfileScreen />}
        {app.screen === 'postround' && <PostRoundScreen />}
        {app.screen === 'recdetail' && <RecommendationScreen />}
        {app.screen === 'stats' && <StatsScreen />}
      </ScrollView>

      {showNav && <BottomNav />}

      {app.clubSheet && <ClubTrackingSheet />}
      {app.drawer === 'confidence' && <ConfidenceDrawer />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    ...(Platform.OS === 'web' ? ({ maxWidth: 480, marginHorizontal: 'auto', width: '100%' } as any) : null),
  },
  scroll: {
    flex: 1,
  },
});
