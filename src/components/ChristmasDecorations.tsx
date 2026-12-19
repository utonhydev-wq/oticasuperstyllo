import type { CSSProperties } from 'react';

interface BulbConfig {
  x: number;
  y: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
}

const GARLAND_BULBS: ReadonlyArray<BulbConfig> = [
  { x: 45, y: 12.5, color: '#D9B253', glow: 'rgba(217, 178, 83, 0.65)', duration: '4.1s', delay: '0s' },
  { x: 115, y: 17.5, color: '#C83E3B', glow: 'rgba(200, 62, 59, 0.55)', duration: '4.8s', delay: '-1.3s' },
  { x: 185, y: 13.5, color: '#2E8B6E', glow: 'rgba(46, 139, 110, 0.58)', duration: '3.9s', delay: '-2.7s' },
  { x: 255, y: 8.5, color: '#E5A93C', glow: 'rgba(229, 169, 60, 0.62)', duration: '5.2s', delay: '-0.8s' },
  { x: 325, y: 14.5, color: '#D9B253', glow: 'rgba(217, 178, 83, 0.65)', duration: '4.4s', delay: '-3.1s' },
  { x: 395, y: 17.5, color: '#C83E3B', glow: 'rgba(200, 62, 59, 0.55)', duration: '3.7s', delay: '-1.9s' },
  { x: 465, y: 12.5, color: '#2E8B6E', glow: 'rgba(46, 139, 110, 0.58)', duration: '5.0s', delay: '-4.2s' },
  { x: 535, y: 8.5, color: '#E5A93C', glow: 'rgba(229, 169, 60, 0.62)', duration: '4.2s', delay: '-0.5s' },
  { x: 605, y: 15.0, color: '#D9B253', glow: 'rgba(217, 178, 83, 0.65)', duration: '4.9s', delay: '-2.4s' },
  { x: 675, y: 17.5, color: '#C83E3B', glow: 'rgba(200, 62, 59, 0.55)', duration: '3.8s', delay: '-1.1s' },
  { x: 745, y: 12.5, color: '#2E8B6E', glow: 'rgba(46, 139, 110, 0.58)', duration: '5.4s', delay: '-3.6s' },
  { x: 815, y: 9.0, color: '#E5A93C', glow: 'rgba(229, 169, 60, 0.62)', duration: '4.3s', delay: '-2.0s' },
  { x: 885, y: 15.5, color: '#D9B253', glow: 'rgba(217, 178, 83, 0.65)', duration: '4.6s', delay: '-0.9s' },
  { x: 955, y: 17.5, color: '#C83E3B', glow: 'rgba(200, 62, 59, 0.55)', duration: '3.6s', delay: '-2.8s' },
  { x: 1025, y: 12.5, color: '#2E8B6E', glow: 'rgba(46, 139, 110, 0.58)', duration: '5.1s', delay: '-1.5s' },
  { x: 1095, y: 8.5, color: '#E5A93C', glow: 'rgba(229, 169, 60, 0.62)', duration: '4.0s', delay: '-3.4s' },
  { x: 1165, y: 15.0, color: '#D9B253', glow: 'rgba(217, 178, 83, 0.65)', duration: '4.7s', delay: '-0.6s' },
  { x: 1235, y: 17.5, color: '#C83E3B', glow: 'rgba(200, 62, 59, 0.55)', duration: '5.3s', delay: '-2.2s' },
  { x: 1305, y: 13.0, color: '#2E8B6E', glow: 'rgba(46, 139, 110, 0.58)', duration: '3.8s', delay: '-4.0s' },
  { x: 1375, y: 9.5, color: '#E5A93C', glow: 'rgba(229, 169, 60, 0.62)', duration: '4.5s', delay: '-1.7s' },
];

export function ChristmasLightsGarland() {
  return (
    <div
      aria-hidden="true"
      className="christmas-lights-garland pointer-events-none overflow-hidden absolute top-full inset-x-0 h-7 z-40 select-none"
    >
      <svg
        viewBox="0 0 1440 30"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        {/* Delicate scalloped wire hanging gently below the Header */}
        <path
          d="M0 4 Q120 22 255 6 Q390 22 535 6 Q675 22 815 6 Q955 22 1095 6 Q1235 22 1375 6 Q1410 12 1440 5"
          className="stroke-[#B8923A]/45 dark:stroke-[#D9B253]/40"
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {GARLAND_BULBS.map((bulb, idx) => {
          const pulseStyle = {
            '--bulb-duration': bulb.duration,
            '--bulb-delay': bulb.delay,
          } as CSSProperties;

          return (
            <g key={idx} className="christmas-light-bulb" style={pulseStyle}>
              {/* Small dark metallic socket */}
              <rect
                x={bulb.x - 1.3}
                y={bulb.y - 1}
                width="2.6"
                height="2.6"
                rx="0.6"
                className="fill-[#3A4D46] dark:fill-[#2D4F45]"
              />
              {/* Soft diffuse halo */}
              <circle cx={bulb.x} cy={bulb.y + 4.4} r="6.2" fill={bulb.glow} opacity="0.34" />
              {/* Warm bulb core */}
              <ellipse cx={bulb.x} cy={bulb.y + 4.4} rx="2.4" ry="3.2" fill={bulb.color} />
              {/* Tiny specular highlight */}
              <circle cx={bulb.x - 0.6} cy={bulb.y + 3.4} r="0.65" fill="#FFFDF7" opacity="0.72" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface SnowflakeSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacityDark: number;
  opacityLight: number;
  tone: 'gold' | 'pearl';
  desktopOnly?: boolean;
}

// 11 lightweight mobile flakes (<=768px) + 13 desktop-only flakes = 24 total on md+ (GPU translate3d only)
const SNOWFLAKES: ReadonlyArray<SnowflakeSpec> = [
  { left: '5%', size: 3, duration: '13.5s', delay: '-2.1s', sway: '14px', opacityDark: 0.42, opacityLight: 0.36, tone: 'gold' },
  { left: '14%', size: 4, duration: '16.2s', delay: '-9.4s', sway: '-16px', opacityDark: 0.34, opacityLight: 0.3, tone: 'pearl' },
  { left: '23%', size: 2.5, duration: '11.8s', delay: '-5.2s', sway: '12px', opacityDark: 0.48, opacityLight: 0.38, tone: 'gold' },
  { left: '33%', size: 3, duration: '14.6s', delay: '-7.8s', sway: '15px', opacityDark: 0.45, opacityLight: 0.36, tone: 'gold' },
  { left: '43%', size: 2.5, duration: '12.4s', delay: '-3.5s', sway: '-11px', opacityDark: 0.52, opacityLight: 0.4, tone: 'pearl' },
  { left: '52%', size: 3.5, duration: '15.8s', delay: '-11.2s', sway: '17px', opacityDark: 0.38, opacityLight: 0.32, tone: 'gold' },
  { left: '62%', size: 4, duration: '18.2s', delay: '-6.4s', sway: '-14px', opacityDark: 0.3, opacityLight: 0.28, tone: 'pearl' },
  { left: '71%', size: 2.5, duration: '13.1s', delay: '-1.6s', sway: '13px', opacityDark: 0.5, opacityLight: 0.38, tone: 'gold' },
  { left: '80%', size: 3.5, duration: '16.8s', delay: '-14.3s', sway: '-16px', opacityDark: 0.36, opacityLight: 0.3, tone: 'pearl' },
  { left: '89%', size: 3, duration: '14.0s', delay: '-8.5s', sway: '14px', opacityDark: 0.46, opacityLight: 0.36, tone: 'gold' },
  { left: '96%', size: 3, duration: '15.1s', delay: '-0.9s', sway: '-13px', opacityDark: 0.44, opacityLight: 0.34, tone: 'pearl' },

  // Desktop-only extra 13 flakes (total 24 on md+)
  { left: '8%', size: 2.5, duration: '14.8s', delay: '-6.2s', sway: '11px', opacityDark: 0.4, opacityLight: 0.34, tone: 'pearl', desktopOnly: true },
  { left: '17%', size: 3.5, duration: '17.6s', delay: '-12.4s', sway: '-15px', opacityDark: 0.32, opacityLight: 0.28, tone: 'gold', desktopOnly: true },
  { left: '26%', size: 4.5, duration: '18.4s', delay: '-13.1s', sway: '-18px', opacityDark: 0.3, opacityLight: 0.28, tone: 'pearl', desktopOnly: true },
  { left: '30%', size: 2, duration: '11.4s', delay: '-3.1s', sway: '10px', opacityDark: 0.54, opacityLight: 0.42, tone: 'pearl', desktopOnly: true },
  { left: '38%', size: 4.5, duration: '18.9s', delay: '-15.0s', sway: '-19px', opacityDark: 0.26, opacityLight: 0.26, tone: 'gold', desktopOnly: true },
  { left: '47%', size: 3, duration: '13.9s', delay: '-8.1s', sway: '14px', opacityDark: 0.44, opacityLight: 0.35, tone: 'pearl', desktopOnly: true },
  { left: '56%', size: 2.5, duration: '12.2s', delay: '-1.9s', sway: '-12px', opacityDark: 0.48, opacityLight: 0.38, tone: 'gold', desktopOnly: true },
  { left: '66%', size: 4, duration: '16.8s', delay: '-10.1s', sway: '16px', opacityDark: 0.34, opacityLight: 0.3, tone: 'pearl', desktopOnly: true },
  { left: '74%', size: 3, duration: '14.3s', delay: '-5.7s', sway: '-13px', opacityDark: 0.42, opacityLight: 0.34, tone: 'gold', desktopOnly: true },
  { left: '78%', size: 5, duration: '20.0s', delay: '-16.5s', sway: '18px', opacityDark: 0.25, opacityLight: 0.25, tone: 'pearl', desktopOnly: true },
  { left: '85%', size: 2.5, duration: '12.9s', delay: '-4.7s', sway: '-12px', opacityDark: 0.5, opacityLight: 0.4, tone: 'pearl', desktopOnly: true },
  { left: '92%', size: 4, duration: '16.5s', delay: '-10.8s', sway: '15px', opacityDark: 0.36, opacityLight: 0.32, tone: 'gold', desktopOnly: true },
  { left: '98%', size: 2.5, duration: '13.4s', delay: '-7.3s', sway: '-11px', opacityDark: 0.46, opacityLight: 0.38, tone: 'gold', desktopOnly: true },
];

export function ChristmasSnowfall({ isDark }: { isDark: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="christmas-snowfall fixed inset-0 pointer-events-none overflow-hidden z-30 select-none"
    >
      {SNOWFLAKES.map((flake, idx) => {
        const flakeStyle = {
          left: flake.left,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          opacity: isDark ? flake.opacityDark : flake.opacityLight,
          '--flake-duration': flake.duration,
          '--flake-delay': flake.delay,
          '--flake-sway': flake.sway,
        } as CSSProperties;

        const toneClass =
          flake.tone === 'gold'
            ? 'bg-[#D9B253] dark:bg-[#F5F1E8]'
            : 'bg-[#C7B27C] dark:bg-[#FFFFFF]';

        return (
          <span
            key={idx}
            style={flakeStyle}
            className={`christmas-snowflake absolute -top-3 rounded-full ${toneClass} ${
              flake.desktopOnly ? 'hidden md:block' : 'block'
            }`}
          />
        );
      })}
    </div>
  );
}
