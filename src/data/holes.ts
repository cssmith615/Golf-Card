export interface Hole {
  n: number;
  par: number;
  yds: number;
  si: number;
  score: number | null;
  putts: number;
  fir: boolean | null; // null = not applicable / not yet set (par 3s stay null)
  gir: boolean;
  pen: number;
}

export const INITIAL_HOLES: Hole[] = [
  { n: 1, par: 4, yds: 412, si: 7, score: 5, putts: 2, fir: false, gir: false, pen: 0 },
  { n: 2, par: 3, yds: 178, si: 15, score: 3, putts: 1, fir: null, gir: true, pen: 0 },
  { n: 3, par: 5, yds: 538, si: 3, score: 6, putts: 2, fir: true, gir: false, pen: 0 },
  { n: 4, par: 4, yds: 401, si: 9, score: 4, putts: 2, fir: true, gir: true, pen: 0 },
  { n: 5, par: 4, yds: 433, si: 1, score: 4, putts: 1, fir: false, gir: true, pen: 0 },
  { n: 6, par: 3, yds: 165, si: 17, score: 4, putts: 2, fir: null, gir: false, pen: 1 },
  { n: 7, par: 4, yds: 389, si: 11, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 8, par: 5, yds: 512, si: 5, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 9, par: 4, yds: 420, si: 13, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 10, par: 4, yds: 398, si: 8, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 11, par: 4, yds: 447, si: 2, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 12, par: 5, yds: 521, si: 4, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 13, par: 3, yds: 205, si: 16, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 14, par: 4, yds: 410, si: 10, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 15, par: 4, yds: 388, si: 12, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 16, par: 3, yds: 172, si: 18, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 17, par: 5, yds: 505, si: 6, score: null, putts: 2, fir: null, gir: false, pen: 0 },
  { n: 18, par: 4, yds: 415, si: 14, score: null, putts: 2, fir: null, gir: false, pen: 0 },
];
