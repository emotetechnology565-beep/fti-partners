import type { CSSProperties } from 'react';

export interface LoaderProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | number;
  color?: string;
  label?: string;
  inline?: boolean;
  dark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: 22,
  sm: 32,
  md: 84,
  lg: 128,
} as const;

const BOXES = [0, 1, 2, 3, 4, 5, 6, 7] as const;

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `rgb(${r}, ${g}, ${b})`;
}

export function Loader({
  size = 'md',
  color = '#1565D8',
  label,
  inline = false,
  dark = false,
  className,
}: LoaderProps) {
  const targetSize = typeof size === 'number' ? size : SIZE_MAP[size];
  const scale = targetSize / 160;
  const leftShade = shadeHex(color, 1.28);
  const rightShade = shadeHex(color, 0.72);

  const stageStyle: CSSProperties = {
    width: targetSize,
    height: targetSize,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
  };

  const innerStyle = {
    width: 200,
    height: 320,
    position: 'absolute',
    left: targetSize / 2 - 100,
    top: targetSize / 2 - 124,
    '--background': color,
    '--left-shade': leftShade,
    '--right-shade': rightShade,
    transform: `scale(${scale})`,
    transformOrigin: '100px 124px',
  } as unknown as CSSProperties;

  return (
    <div
      role="progressbar"
      aria-busy="true"
      aria-label={label ?? 'Loading'}
      className={className}
      style={{
        display: 'flex',
        flexDirection: inline ? 'row' : 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <div style={stageStyle} aria-hidden="true">
        <div
          className={`fti-iso-loader fti-iso-no-mask${dark ? ' fti-iso-dark' : ''}`}
          style={innerStyle}
        >
          {BOXES.map((i) => (
            <div key={i} className={`box box${i}`}>
              <div />
            </div>
          ))}
          <div className="ground">
            <div />
          </div>
        </div>
      </div>
      {label ? (
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            color: dark ? '#DCE7F8' : 'var(--fti-muted)',
            textAlign: inline ? 'left' : 'center',
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

