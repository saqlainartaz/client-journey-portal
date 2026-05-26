'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '@/components/portal/Icon';
import { SUPPORT } from '@/lib/portal-data';

type LinkType = 'photo' | 'social' | 'reference' | 'broll' | 'website' | 'other';

const LINK_TYPES: { id: LinkType; label: string; help: string }[] = [
  { id: 'photo', label: 'Photo gallery', help: 'Google Drive, Dropbox, or any shareable link.' },
  { id: 'social', label: 'Social handle', help: 'Instagram, TikTok, LinkedIn — any platform.' },
  { id: 'reference', label: 'Visual reference', help: 'A look, a feel, a vibe you want us to match.' },
  { id: 'broll', label: 'B-roll footage', help: 'Existing video we can pull from.' },
  { id: 'website', label: 'Your website', help: 'Or a press page, portfolio, etc.' },
  { id: 'other', label: 'Other', help: 'Anything else you want us to see.' },
];

type PendingLink = { id: string; type: LinkType; url: string; note: string };

const DEFAULT_TYPE: LinkType = 'photo';
const TRANSITION_MS = 320;
const CONFIRMATION_MS = 1800;

export function SubmitLinksModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [type, setType] = useState<LinkType>(DEFAULT_TYPE);
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState<PendingLink[]>([]);
  const [confirmation, setConfirmation] = useState(false);
  const urlInputRef = useRef<HTMLInputElement | null>(null);

  // Focus URL input when modal opens.
  useEffect(() => {
    if (open) {
      const id = setTimeout(() => urlInputRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [open]);

  // Esc closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Reset state after the close transition completes, regardless of close path.
  useEffect(() => {
    if (open) return;
    const id = setTimeout(() => {
      setType(DEFAULT_TYPE);
      setUrl('');
      setNote('');
      setSubmitted([]);
      setConfirmation(false);
    }, TRANSITION_MS);
    return () => clearTimeout(id);
  }, [open]);

  function add() {
    const u = url.trim();
    if (!u) return;
    setSubmitted((prev) => [{ id: 'l-' + Date.now(), type, url: u, note: note.trim() }, ...prev]);
    setUrl('');
    setNote('');
  }

  function send() {
    const trimmed = url.trim();
    if (submitted.length === 0 && !trimmed) return;
    if (trimmed) {
      setSubmitted((prev) => [{ id: 'l-' + Date.now(), type, url: trimmed, note: note.trim() }, ...prev]);
      setUrl('');
      setNote('');
    }
    setConfirmation(true);
    setTimeout(onClose, CONFIRMATION_MS);
  }

  const sendCount = submitted.length + (url.trim() ? 1 : 0);
  const sendEnabled = sendCount > 0;
  const addEnabled = !!url.trim();
  const activeType = LINK_TYPES.find((t) => t.id === type);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .25s ease',
        }}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Submit links to the studio"
        aria-hidden={!open}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(520px, 100vw)',
          zIndex: 51,
          background: '#13110f',
          borderLeft: '1px solid rgba(245,241,234,0.08)',
          display: 'flex',
          flexDirection: 'column',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .3s cubic-bezier(.4,.0,.2,1)',
          boxShadow: '-40px 0 80px -20px rgba(0,0,0,0.5)',
        }}
      >
        <Header onClose={onClose} />

        {confirmation ? (
          <Confirmation count={sendCount || submitted.length} />
        ) : (
          <div style={{ flex: 1, padding: '8px 28px 14px', overflowY: 'auto' }}>
            <Intro />

            <Field label="What kind of link?">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {LINK_TYPES.map((t) => {
                  const active = type === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setType(t.id)}
                      style={{
                        textAlign: 'left',
                        cursor: 'pointer',
                        padding: '10px 12px',
                        borderRadius: 8,
                        background: active ? 'rgba(228,36,44,0.10)' : 'rgba(245,241,234,0.03)',
                        border: active ? '1px solid rgba(228,36,44,0.40)' : '1px solid rgba(245,241,234,0.08)',
                        color: active ? '#f5f1ea' : 'rgba(245,241,234,0.78)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: 12,
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 12,
                  color: 'rgba(245,241,234,0.6)',
                  marginTop: 8,
                }}
              >
                {activeType?.help}
              </div>
            </Field>

            <Field label="URL">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: 'rgba(14,13,12,0.6)',
                  border: '1px solid rgba(245,241,234,0.12)',
                  borderRadius: 10,
                }}
              >
                <Icon name="link" size={15} />
                <input
                  ref={urlInputRef}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://…"
                  aria-label="URL"
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#f5f1ea',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 14,
                  }}
                />
              </div>
            </Field>

            <Field label="Note (optional)">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Anything we should know about this link…"
                aria-label="Note"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  background: 'rgba(14,13,12,0.6)',
                  border: '1px solid rgba(245,241,234,0.12)',
                  borderRadius: 10,
                  color: '#f5f1ea',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13,
                  lineHeight: 1.5,
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </Field>

            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button
                type="button"
                onClick={add}
                disabled={!addEnabled}
                style={{
                  padding: '11px 18px',
                  borderRadius: 999,
                  cursor: addEnabled ? 'pointer' : 'not-allowed',
                  background: addEnabled ? 'transparent' : 'rgba(245,241,234,0.04)',
                  color: addEnabled ? '#f5f1ea' : '#7a7368',
                  border: `1px solid ${addEnabled ? 'rgba(245,241,234,0.20)' : 'rgba(245,241,234,0.08)'}`,
                  fontFamily: 'var(--font-sans)',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Icon name="plus" size={12} /> Add another link
              </button>
            </div>

            {submitted.length > 0 && (
              <div style={{ marginTop: 26 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 10,
                    letterSpacing: 2.5,
                    textTransform: 'uppercase',
                    color: '#9b9388',
                    marginBottom: 10,
                  }}
                >
                  Pending — {submitted.length}
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {submitted.map((s) => (
                    <PendingItem
                      key={s.id}
                      item={s}
                      onRemove={() => setSubmitted((prev) => prev.filter((p) => p.id !== s.id))}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!confirmation && (
          <div
            style={{
              padding: '18px 28px calc(18px + env(safe-area-inset-bottom))',
              borderTop: '1px solid rgba(245,241,234,0.08)',
              background: '#0e0d0c',
            }}
          >
            <button
              type="button"
              onClick={send}
              disabled={!sendEnabled}
              style={{
                width: '100%',
                padding: '14px 0',
                borderRadius: 999,
                border: 'none',
                background: sendEnabled ? 'var(--accent)' : 'rgba(245,241,234,0.06)',
                color: sendEnabled ? '#fff' : '#7a7368',
                cursor: sendEnabled ? 'pointer' : 'not-allowed',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <Icon name="upload" size={13} /> Send to our team
            </button>
            <div
              style={{
                textAlign: 'center',
                marginTop: 10,
                fontFamily: 'var(--font-sans)',
                fontSize: 11,
                color: '#7a7368',
              }}
            >
              We&rsquo;ll confirm receipt at{' '}
              <a href={`mailto:${SUPPORT.email}`} style={{ color: '#9b9388' }}>
                {SUPPORT.email}
              </a>
              .
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function Header({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        padding: '20px 28px 16px',
        borderBottom: '1px solid rgba(245,241,234,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'var(--accent)',
            fontWeight: 700,
            marginBottom: 6,
          }}
        >
          Send us
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1, letterSpacing: 0.3 }}>
          Submit links
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        style={{ background: 'transparent', border: 'none', color: '#9b9388', cursor: 'pointer', padding: 6 }}
      >
        <Icon name="close" size={18} />
      </button>
    </div>
  );
}

function Intro() {
  return (
    <div style={{ paddingTop: 18, paddingBottom: 6 }}>
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 15,
          color: 'rgba(245,241,234,0.78)',
          lineHeight: 1.5,
          maxWidth: 440,
        }}
      >
        Got photo galleries, B-roll, social handles, or visual references for us to pull from? Drop the links here and our team will pick them up.
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ marginTop: 18 }}>
      <label
        style={{
          display: 'block',
          fontFamily: 'var(--font-sans)',
          fontSize: 10,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          color: '#9b9388',
          marginBottom: 10,
          fontWeight: 700,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Confirmation({ count }: { count: number }) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 32px',
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(95,227,154,0.14)',
          color: '#5fe39a',
          border: '1px solid rgba(95,227,154,0.30)',
          marginBottom: 20,
        }}
      >
        <Icon name="check" size={32} stroke={2.5} />
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: 0.3, lineHeight: 1, marginBottom: 10 }}>
        Sent.
      </div>
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 15,
          color: 'rgba(245,241,234,0.7)',
          lineHeight: 1.5,
          maxWidth: 340,
        }}
      >
        {count} {count === 1 ? 'link is' : 'links are'} with our team. We&rsquo;ll reply by email if we need anything else.
      </div>
    </div>
  );
}

function PendingItem({ item, onRemove }: { item: PendingLink; onRemove: () => void }) {
  const typeLabel = LINK_TYPES.find((t) => t.id === item.type)?.label;
  return (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: 10,
        background: 'rgba(245,241,234,0.03)',
        border: '1px solid rgba(245,241,234,0.08)',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(228,36,44,0.10)',
          color: 'var(--accent)',
          flexShrink: 0,
        }}
      >
        <Icon name="link" size={14} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            color: '#9b9388',
            marginBottom: 2,
          }}
        >
          {typeLabel}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            color: '#f5f1ea',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {item.url}
        </div>
        {item.note && (
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 11,
              color: 'rgba(245,241,234,0.7)',
              marginTop: 3,
            }}
          >
            {item.note}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#7a7368',
          cursor: 'pointer',
          padding: 6,
        }}
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
