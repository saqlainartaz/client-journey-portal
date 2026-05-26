import type { CSSProperties, ReactNode } from 'react';

export type PillTone = 'red' | 'green' | 'amber' | 'neutral' | 'paper';

const TONES: Record<PillTone, { bg: string; fg: string; bd: string }> = {
  red: { bg: 'rgba(229,9,20,0.14)', fg: '#ff5a5a', bd: 'rgba(229,9,20,0.35)' },
  green: { bg: 'rgba(74,222,128,0.10)', fg: '#5fe39a', bd: 'rgba(74,222,128,0.28)' },
  amber: { bg: 'rgba(228,169,60,0.10)', fg: '#f0bf5a', bd: 'rgba(228,169,60,0.28)' },
  neutral: { bg: 'rgba(255,255,255,0.06)', fg: '#d4d4d8', bd: 'rgba(255,255,255,0.12)' },
  paper: { bg: '#f5f1ea', fg: '#0a0a0b', bd: '#f5f1ea' },
};

export function Pill({
  children,
  tone = 'neutral',
  style,
}: {
  children: ReactNode;
  tone?: PillTone;
  style?: CSSProperties;
}) {
  const t = TONES[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 999,
        fontFamily: 'var(--font-sans)',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
        background: t.bg,
        color: t.fg,
        border: `1px solid ${t.bd}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
