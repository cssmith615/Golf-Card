import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { INITIAL_HOLES, Hole } from '../data/holes';

export type Screen = 'home' | 'start' | 'live' | 'distances' | 'profile' | 'postround' | 'recdetail' | 'stats';
export type Tab = 'home' | 'bag' | 'stats' | 'you';
export type ShotType = 'full' | 'layup' | 'punch' | 'chip' | 'recovery';
export type ShotQual = 'flushed' | 'normal' | 'mishit';
export type DrawerKey = 'confidence' | null;

interface State {
  screen: Screen;
  tab: Tab;
  drawer: DrawerKey;
  clubSheet: boolean;
  shotType: ShotType;
  shotQual: ShotQual;
  loggedClub: string;
  selClub: string;
  distToPin: number;
  statsRange: 5 | 10 | 20;
  tee: string;
  format: string;
  trackClubs: boolean;
  holeIdx: number;
  holes: Hole[];
}

const initialState: State = {
  screen: 'home',
  tab: 'home',
  drawer: null,
  clubSheet: false,
  shotType: 'full',
  shotQual: 'normal',
  loggedClub: '8i',
  selClub: '7i',
  distToPin: 152,
  statsRange: 5,
  tee: 'Blue',
  format: 'Stroke',
  trackClubs: true,
  holeIdx: 6,
  holes: INITIAL_HOLES,
};

interface AppStateValue extends State {
  go: (s: Screen) => void;
  openClub: (id: string) => void;
  openRec: () => void;
  finishRound: () => void;
  curIdx: () => number;
  incScore: () => void;
  decScore: () => void;
  incPutts: () => void;
  decPutts: () => void;
  setFir: (v: boolean) => void;
  toggleGir: () => void;
  togglePen: () => void;
  nextHole: () => void;
  prevHole: () => void;
  openSheet: () => void;
  closeSheet: () => void;
  pickClub: (id: string) => void;
  setShot: (t: ShotType) => void;
  setQual: (q: ShotQual) => void;
  confirmShot: () => void;
  openDrawer: (k: DrawerKey) => void;
  closeDrawer: () => void;
  setRange: (n: 5 | 10 | 20) => void;
  setTee: (t: string) => void;
  setFormat: (f: string) => void;
  toggleTrack: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initialState);

  const curIdx = useCallback(() => Math.max(0, Math.min(17, state.holeIdx)), [state.holeIdx]);

  const patchHole = useCallback((patch: Partial<Hole>) => {
    setState((s) => {
      const idx = Math.max(0, Math.min(17, s.holeIdx));
      const holes = s.holes.map((h, i) => (i === idx ? { ...h, ...patch } : h));
      return { ...s, holes };
    });
  }, []);

  const go = useCallback((s: Screen) => {
    setState((st) => ({
      ...st,
      screen: s,
      tab: s === 'home' ? 'home' : s === 'distances' ? 'bag' : s === 'stats' ? 'stats' : st.tab,
      clubSheet: false,
      drawer: null,
    }));
  }, []);

  const value = useMemo<AppStateValue>(() => {
    const scoreValAt = (s: State) => {
      const h = s.holes[Math.max(0, Math.min(17, s.holeIdx))];
      return h.score == null ? h.par : h.score;
    };
    return {
      ...state,
      go,
      openClub: (id) => setState((s) => ({ ...s, selClub: id, screen: 'profile', clubSheet: false, drawer: null })),
      openRec: () => setState((s) => ({ ...s, screen: 'recdetail', drawer: null })),
      finishRound: () => setState((s) => ({ ...s, screen: 'postround', tab: 'home' })),
      curIdx,
      incScore: () => patchHole({ score: Math.min(12, scoreValAt(state) + 1) }),
      decScore: () => patchHole({ score: Math.max(1, scoreValAt(state) - 1) }),
      incPutts: () => patchHole({ putts: Math.min(6, state.holes[curIdx()].putts + 1) }),
      decPutts: () => patchHole({ putts: Math.max(0, state.holes[curIdx()].putts - 1) }),
      setFir: (v) => patchHole({ fir: state.holes[curIdx()].fir === v ? null : v }),
      toggleGir: () => patchHole({ gir: !state.holes[curIdx()].gir }),
      togglePen: () => patchHole({ pen: state.holes[curIdx()].pen ? 0 : 1 }),
      nextHole: () =>
        setState((s) => {
          const idx = Math.max(0, Math.min(17, s.holeIdx));
          const h = s.holes[idx];
          const holes = h.score == null ? s.holes.map((hh, i) => (i === idx ? { ...hh, score: hh.par } : hh)) : s.holes;
          return { ...s, holes, holeIdx: Math.min(17, s.holeIdx + 1) };
        }),
      prevHole: () => setState((s) => ({ ...s, holeIdx: Math.max(0, s.holeIdx - 1) })),
      openSheet: () => setState((s) => ({ ...s, clubSheet: true })),
      closeSheet: () => setState((s) => ({ ...s, clubSheet: false })),
      pickClub: (id) => setState((s) => ({ ...s, loggedClub: id })),
      setShot: (t) => setState((s) => ({ ...s, shotType: t })),
      setQual: (q) => setState((s) => ({ ...s, shotQual: q })),
      confirmShot: () => setState((s) => ({ ...s, clubSheet: false })),
      openDrawer: (k) => setState((s) => ({ ...s, drawer: k })),
      closeDrawer: () => setState((s) => ({ ...s, drawer: null })),
      setRange: (n) => setState((s) => ({ ...s, statsRange: n })),
      setTee: (t) => setState((s) => ({ ...s, tee: t })),
      setFormat: (f) => setState((s) => ({ ...s, format: f })),
      toggleTrack: () => setState((s) => ({ ...s, trackClubs: !s.trackClubs })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, go, curIdx, patchHole]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
