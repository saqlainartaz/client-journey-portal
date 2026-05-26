'use client';

import { Icon } from '@/components/portal/Icon';
import { SUPPORT } from '@/lib/portal-data';
import type { GuideEntry } from './guides-data';

export function GuideRow({
  guide,
  open,
  onToggle,
  highlight,
}: {
  guide: GuideEntry;
  open: boolean;
  onToggle: () => void;
  highlight: boolean;
}) {
  const accentBorder = open || highlight;

  return (
    <div
      style={{
        borderRadius: 14,
        overflow: 'hidden',
        background: open ? '#23201c' : '#1c1916',
        border: accentBorder ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.08)',
        transition: 'background .15s ease, border-color .15s ease',
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          padding: '22px 26px',
          background: 'transparent',
          border: 'none',
          color: '#f5f1ea',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: 18,
          alignItems: 'center',
        }}
      >
        <span
          style={{
            width: 46,
            height: 46,
            borderRadius: 11,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            background: accentBorder ? 'rgba(228,36,44,0.14)' : 'rgba(245,241,234,0.04)',
            color: accentBorder ? 'var(--accent)' : '#9b9388',
            border: `1px solid ${accentBorder ? 'rgba(228,36,44,0.28)' : 'rgba(245,241,234,0.08)'}`,
          }}
        >
          <Icon name={guide.icon} size={20} />
        </span>
        <span style={{ minWidth: 0, display: 'block' }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 5,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 1.5, color: '#9b9388' }}>
              {String(guide.n).padStart(2, '0')} · {guide.tag}
            </span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: '#7a7368', letterSpacing: 0.5 }}>
              · {guide.minutes} min read
            </span>
            {highlight && (
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'var(--accent)',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                }}
              >
                For you now
              </span>
            )}
          </span>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(22px, 2.6vw, 26px)',
              lineHeight: 1.1,
              letterSpacing: 0.2,
              marginBottom: 6,
            }}
          >
            {guide.title}
          </span>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 14,
              color: 'rgba(245,241,234,0.7)',
              lineHeight: 1.45,
            }}
          >
            {guide.blurb}
          </span>
        </span>
        <span
          aria-hidden
          style={{
            color: open ? 'var(--accent)' : '#7a7368',
            transform: open ? 'rotate(90deg)' : 'none',
            transition: 'transform .2s ease, color .15s ease',
            display: 'inline-flex',
          }}
        >
          <Icon name="chevron" size={16} />
        </span>
      </button>

      {open && (
        <div style={{ padding: '4px 26px 24px' }}>
          <div style={{ height: 1, background: 'rgba(245,241,234,0.08)', margin: '6px 0 18px' }} />
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 10,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: '#9b9388',
              marginBottom: 12,
            }}
          >
            In this guide
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {guide.topics.map((t, i) => (
              <div
                key={t}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 8,
                  background: 'rgba(14,13,12,0.5)',
                  border: '1px solid rgba(245,241,234,0.06)',
                }}
              >
                <span
                  aria-hidden
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(228,36,44,0.10)',
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-display)',
                    fontSize: 11,
                    flexShrink: 0,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'rgba(245,241,234,0.9)' }}>
                  {t}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 18,
              padding: '14px 16px',
              borderRadius: 10,
              background: 'rgba(228,36,44,0.06)',
              border: '1px dashed rgba(228,36,44,0.30)',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 13,
              color: 'rgba(245,241,234,0.78)',
              lineHeight: 1.5,
            }}
          >
            Full article coming soon — we&rsquo;re finalising the copy for this guide. In the meantime,{' '}
            <a
              href={`mailto:${SUPPORT.email}?subject=Question%20about%20${encodeURIComponent(guide.title)}`}
              style={{ color: '#f5f1ea' }}
            >
              email support
            </a>{' '}
            for anything urgent.
          </div>
        </div>
      )}
    </div>
  );
}
