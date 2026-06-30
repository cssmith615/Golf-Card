// Fairway IQ design tokens — ported from project/Fairway IQ.dc.html

export const colors = {
  bg: '#F4F0E6',
  card: '#FFFFFF',
  cardBorder: '#E6DFCD',
  hairline: '#EFE9DA',
  hairline2: '#F1ECDE',

  ink: '#23241F',
  inkStrong: '#15351F',
  textMuted: '#6B6C61',
  textFaint: '#9A9A8C',
  textFainter: '#B7B2A0',
  chip: '#F1ECDD',
  chipBorder: '#D8CFB8',

  green900: '#141A14',
  green800: '#173825',
  green700: '#15351F',
  green600: '#1A3D28',
  green500: '#1E4731',
  green400: '#235239',
  green300: '#2F6B47',
  green200: '#3C6E4A',
  greenTint: '#E9F1EA',
  greenTint2: '#E6F1E8',

  gold: '#E0B341',
  goldDeep: '#1A3322',

  amberTint: '#F7EECF',
  amberTintBorder: '#ECDDAE',
  amberText: '#5B5410',
  amberStrong: '#B07A22',

  redStrong: '#B5482F',
  redTint: '#F7E9E5',
  redTint2: '#EAD9D2',

  greenGood: '#2F8F57',

  white: '#FFFFFF',
} as const;

// 5-stage maturity / confidence system (index 0..4)
export const MAT = {
  col: ['#B3AC9B', '#C99A3A', '#86A85B', '#3C9460', '#1E6E43'],
  bg: ['#EFEADC', '#F7EECF', '#EEF3E0', '#E6F1E8', '#E0EFE5'],
  label: ['No data', 'Early estimate', 'Growing', 'Reliable', 'Personalized'],
  fill: [0, 1, 3, 4, 5],
  desc: [
    'No tracked shots yet — we fall back to your manual estimate.',
    'A handful of shots. Treat as a rough guide, not a recommendation.',
    'The range is narrowing. Starting to trust this club.',
    'Enough data to confidently recommend from this distance.',
    'Your most-tracked clubs. Recommendations are tuned to you.',
  ],
} as const;
