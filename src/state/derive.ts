import { BAG, Club } from '../data/bag';
import { Hole } from '../data/holes';

export interface RoundTotals {
  thru: number;
  total: number;
  rel: number;
  parSum: number;
  putts: number;
  firHit: number;
  firDen: number;
  girHit: number;
}

export function roundTotals(holes: Hole[]): RoundTotals {
  const played = holes.filter((h) => h.score != null);
  const total = played.reduce((a, h) => a + (h.score as number), 0);
  const parSum = played.reduce((a, h) => a + h.par, 0);
  const rel = total - parSum;
  const putts = played.reduce((a, h) => a + h.putts, 0);
  const firDen = played.filter((h) => h.fir !== null).length;
  const firHit = played.filter((h) => h.fir === true).length;
  const girHit = played.filter((h) => h.gir).length;
  return { thru: played.length, total, rel, parSum, putts, firHit, firDen, girHit };
}

export function relStr(rel: number): string {
  return rel === 0 ? 'E' : rel > 0 ? '+' + rel : '' + rel;
}

export function recFor(dist: number): { rec: Club; alt: Club } {
  const cand = BAG.filter((c) => c.cat !== 'Wood');
  const sorted = [...cand].sort((a, b) => Math.abs(a.typ - dist) - Math.abs(b.typ - dist));
  return { rec: sorted[0], alt: sorted[1] };
}

const SCORE_NAMES: Record<string, string> = {
  '-3': 'Albatross',
  '-2': 'Eagle',
  '-1': 'Birdie',
  '0': 'Par',
  '1': 'Bogey',
  '2': 'Double Bogey',
  '3': 'Triple Bogey',
};

export function scoreName(score: number, par: number): string {
  const d = score - par;
  return SCORE_NAMES[d + ''] || (d > 0 ? '+' + d : d + '');
}

export function scoreColor(score: number, par: number): string {
  const d = score - par;
  if (d <= -1) return '#B5482F';
  if (d === 0) return '#23241F';
  return '#3C6E4A';
}
