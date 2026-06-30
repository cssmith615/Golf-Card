import React from 'react';
import Svg, { Path, Circle, SvgProps } from 'react-native-svg';

export type IconName =
  | 'home' | 'bag' | 'chart' | 'flag' | 'target' | 'arrowup' | 'arrowdn'
  | 'check' | 'x' | 'info' | 'gap' | 'bolt' | 'edit' | 'plus' | 'sun'
  | 'tee' | 'back' | 'filter' | 'clock' | 'dots' | 'wifi' | 'signal' | 'battery';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.85 }: IconProps) {
  const p = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const body: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <Path d="M3 10.5 12 3l9 7.5" {...p} />
        <Path d="M5 9.5V20h14V9.5" {...p} />
        <Path d="M9.5 20v-5h5v5" {...p} />
      </>
    ),
    bag: (
      <>
        <Path d="M6 8h12l-1 12H7L6 8z" {...p} />
        <Path d="M9 8V6a3 3 0 0 1 6 0v2" {...p} />
        <Path d="M12 12v4" {...p} />
      </>
    ),
    chart: (
      <>
        <Path d="M4 20V10" {...p} />
        <Path d="M10 20V4" {...p} />
        <Path d="M16 20v-7" {...p} />
        <Path d="M22 20H2" {...p} strokeWidth={strokeWidth * 0.86} />
      </>
    ),
    flag: (
      <>
        <Path d="M6 21V4" {...p} />
        <Path d="M6 4.5h11l-2.2 3.2L17 11H6" {...p} />
      </>
    ),
    target: (
      <>
        <Circle cx={12} cy={12} r={8} fill="none" stroke={color} strokeWidth={strokeWidth} />
        <Circle cx={12} cy={12} r={3.4} fill="none" stroke={color} strokeWidth={strokeWidth} />
        <Path d="M12 1.5V4" {...p} />
        <Path d="M12 20v2.5" {...p} />
        <Path d="M22.5 12H20" {...p} />
        <Path d="M4 12H1.5" {...p} />
      </>
    ),
    arrowup: (
      <>
        <Path d="M12 19V5" {...p} />
        <Path d="M6 11l6-6 6 6" {...p} />
      </>
    ),
    arrowdn: (
      <>
        <Path d="M12 5v14" {...p} />
        <Path d="M6 13l6 6 6-6" {...p} />
      </>
    ),
    check: <Path d="M4 12.5l5 5L20 6.5" {...p} />,
    x: (
      <>
        <Path d="M6 6l12 12" {...p} />
        <Path d="M18 6 6 18" {...p} />
      </>
    ),
    info: (
      <>
        <Circle cx={12} cy={12} r={9} fill="none" stroke={color} strokeWidth={strokeWidth} />
        <Path d="M12 11v5" {...p} />
        <Path d="M12 7.6v.2" {...p} />
      </>
    ),
    gap: (
      <>
        <Path d="M6 4v16" {...p} />
        <Path d="M18 4v16" {...p} />
        <Path d="M9 12h6" {...p} />
        <Path d="M9 12l2-2" {...p} />
        <Path d="M9 12l2 2" {...p} />
        <Path d="M15 12l-2-2" {...p} />
        <Path d="M15 12l-2 2" {...p} />
      </>
    ),
    bolt: <Path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" {...p} />,
    edit: (
      <>
        <Path d="M4 20h4L19 9l-4-4L4 16v4z" {...p} />
        <Path d="M14 6l4 4" {...p} />
      </>
    ),
    plus: (
      <>
        <Path d="M12 5v14" {...p} />
        <Path d="M5 12h14" {...p} />
      </>
    ),
    sun: (
      <>
        <Circle cx={12} cy={12} r={4} fill="none" stroke={color} strokeWidth={strokeWidth} />
        <Path d="M12 2v2" {...p} />
        <Path d="M12 20v2" {...p} />
        <Path d="M2 12h2" {...p} />
        <Path d="M20 12h2" {...p} />
        <Path d="M5 5l1.5 1.5" {...p} />
        <Path d="M17.5 17.5 19 19" {...p} />
        <Path d="M19 5l-1.5 1.5" {...p} />
        <Path d="M6.5 17.5 5 19" {...p} />
      </>
    ),
    tee: (
      <>
        <Path d="M8 3h8" {...p} />
        <Path d="M12 3v9" {...p} />
        <Path d="M9 12h6l-3 9z" {...p} />
      </>
    ),
    back: <Path d="M15 5l-7 7 7 7" {...p} />,
    filter: (
      <>
        <Path d="M3 5h18" {...p} />
        <Path d="M6 12h12" {...p} />
        <Path d="M10 19h4" {...p} />
      </>
    ),
    clock: (
      <>
        <Circle cx={12} cy={12} r={9} fill="none" stroke={color} strokeWidth={strokeWidth} />
        <Path d="M12 7v5l3 2" {...p} />
      </>
    ),
    dots: (
      <>
        <Circle cx={5} cy={12} r={1.6} fill={color} />
        <Circle cx={12} cy={12} r={1.6} fill={color} />
        <Circle cx={19} cy={12} r={1.6} fill={color} />
      </>
    ),
    wifi: (
      <>
        <Path d="M8 2.6c2.1 0 4 .8 5.4 2.2l1-1A9 9 0 0 0 8 1a9 9 0 0 0-6.4 2.8l1 1A7.6 7.6 0 0 1 8 2.6Z" fill={color} />
        <Path d="M8 5.9c1.2 0 2.3.5 3.1 1.3l1-1A6 6 0 0 0 8 4.5a6 6 0 0 0-4.1 1.7l1 1A4.4 4.4 0 0 1 8 5.9Z" fill={color} />
        <Circle cx={8} cy={9.3} r={1.4} fill={color} />
      </>
    ),
    signal: (
      <>
        <Path d="M0 6.5h3v4.5H0z" fill={color} />
        <Path d="M4.5 4h3v7h-3z" fill={color} />
        <Path d="M9 2h3v9H9z" fill={color} />
        <Path d="M13.5 0h3v11h-3z" fill={color} />
      </>
    ),
    battery: (
      <>
        <Path d="M1 1h20v10H1z" fill="none" stroke={color} strokeOpacity={0.4} />
        <Path d="M2.5 2.5h15v7h-15z" fill={color} />
      </>
    ),
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {body[name]}
    </Svg>
  );
}
