export type ClubBasis = 'tracked' | 'mixed' | 'manual';

export interface Club {
  id: string;
  name: string;
  tag: string;
  cat: 'Wood' | 'Hybrid' | 'Iron' | 'Wedge';
  typ: number; // typical carry, yards
  low: number;
  high: number;
  lvl: 0 | 1 | 2 | 3 | 4; // maturity stage
  shots: number;
  basis: ClubBasis;
  shape: string;
  trend: number; // yard delta, signed
}

// Typical-carry gapping spans the whole bag, driver to lob wedge.
export const GMIN = 55;
export const GMAX = 268;

export const BAG: Club[] = [
  { id: 'DR', name: 'Driver', tag: 'Dr', cat: 'Wood', typ: 248, low: 236, high: 261, lvl: 3, shots: 84, basis: 'tracked', shape: 'Fade', trend: 3 },
  { id: '3W', name: '3 Wood', tag: '3W', cat: 'Wood', typ: 226, low: 212, high: 238, lvl: 1, shots: 11, basis: 'mixed', shape: 'Draw', trend: 0 },
  { id: '5W', name: '5 Wood', tag: '5W', cat: 'Wood', typ: 212, low: 201, high: 223, lvl: 2, shots: 23, basis: 'tracked', shape: 'Straight', trend: 2 },
  { id: '4H', name: '4 Hybrid', tag: '4H', cat: 'Hybrid', typ: 205, low: 193, high: 216, lvl: 2, shots: 19, basis: 'tracked', shape: 'Draw', trend: 1 },
  { id: '3i', name: '3 Iron', tag: '3i', cat: 'Iron', typ: 198, low: 0, high: 0, lvl: 0, shots: 0, basis: 'manual', shape: 'Straight', trend: 0 },
  { id: '5i', name: '5 Iron', tag: '5i', cat: 'Iron', typ: 191, low: 181, high: 200, lvl: 2, shots: 22, basis: 'tracked', shape: 'Straight', trend: -1 },
  { id: '6i', name: '6 Iron', tag: '6i', cat: 'Iron', typ: 179, low: 170, high: 187, lvl: 3, shots: 41, basis: 'tracked', shape: 'Straight', trend: 1 },
  { id: '7i', name: '7 Iron', tag: '7i', cat: 'Iron', typ: 167, low: 160, high: 173, lvl: 4, shots: 63, basis: 'tracked', shape: 'Straight', trend: 2 },
  { id: '8i', name: '8 Iron', tag: '8i', cat: 'Iron', typ: 155, low: 147, high: 162, lvl: 3, shots: 48, basis: 'tracked', shape: 'Straight', trend: 1 },
  { id: '9i', name: '9 Iron', tag: '9i', cat: 'Iron', typ: 143, low: 135, high: 150, lvl: 3, shots: 39, basis: 'tracked', shape: 'Straight', trend: 0 },
  { id: 'PW', name: 'Pitching Wedge', tag: 'PW', cat: 'Wedge', typ: 130, low: 124, high: 136, lvl: 4, shots: 57, basis: 'tracked', shape: 'Straight', trend: 1 },
  { id: 'GW', name: 'Gap Wedge', tag: 'GW', cat: 'Wedge', typ: 114, low: 106, high: 121, lvl: 2, shots: 17, basis: 'tracked', shape: 'Straight', trend: 0 },
  { id: 'SW', name: 'Sand Wedge', tag: 'SW', cat: 'Wedge', typ: 97, low: 88, high: 105, lvl: 2, shots: 20, basis: 'tracked', shape: 'High', trend: -1 },
  { id: 'LW', name: 'Lob Wedge', tag: 'LW', cat: 'Wedge', typ: 79, low: 70, high: 88, lvl: 1, shots: 9, basis: 'mixed', shape: 'High', trend: 0 },
];

export function byId(id: string): Club {
  const c = BAG.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown club id: ${id}`);
  return c;
}
