'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/mock-auth';
import { ISLogo } from '@/components/portal/ISLogo';
import { ResponsiveStyles } from '@/components/portal/ResponsiveStyles';
import { AvatarInline, LoginBackdrop } from './LoginBackdrop';

type Stage = 'enter' | 'sent';

export function LoginScreen() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState<Stage>('enter');
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);

  async function finish() {
    await signIn(email);
    router.replace('/dashboard');
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) return;
    setStage('sent');
  }

  function onCode(i: number, v: string) {
    const next = [...code];
    next[i] = v.slice(-1).toUpperCase();
    setCode(next);
    if (v && i < 5) {
      const el = document.getElementById('lc-' + (i + 1));
      if (el) (el as HTMLInputElement).focus();
    }
    if (next.every((c) => c)) setTimeout(() => { void finish(); }, 280);
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: '#0c0b0a',
        color: '#f5f1ea',
        fontFamily: 'var(--font-sans)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <ResponsiveStyles />
      <LoginBackdrop />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '24px clamp(20px, 5vw, 56px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <ISLogo height={18} />
        <a style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: '#9b9388', cursor: 'pointer' }}>
          Need help?
        </a>
      </div>

      <div
        className="resp-2col"
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.05fr 1fr',
          gap: 48,
          padding: 'clamp(40px, 6vw, 80px) clamp(20px, 5vw, 80px)',
          alignItems: 'center',
        }}
      >
        {/* Marquee */}
        <div className="resp-hide-mobile">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ height: 1, width: 40, background: 'var(--accent)' }} />
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388' }}>
              Client Portal · Founder Series
            </div>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 9vw, 128px)', lineHeight: 0.88, margin: '0 0 28px', letterSpacing: 0.5 }}>
            Your show.
            <br />
            <span style={{ color: 'var(--accent)' }}>One sign-in away.</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 20, color: 'rgba(245,241,234,0.78)', maxWidth: 560, lineHeight: 1.5 }}>
            Track every step from acceptance to premiere. Review drafts, sign documents, and talk to your producer — all in one place.
          </p>
          <div style={{ marginTop: 48, display: 'flex', gap: 22, alignItems: 'center' }}>
            <div style={{ display: 'flex' }}>
              {['IS', 'TV', 'IS'].map((i, idx) => (
                <div key={idx} style={{ marginLeft: idx ? -8 : 0, border: '2px solid #0c0b0a', borderRadius: '50%' }}>
                  <AvatarInline initials={i} />
                </div>
              ))}
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 14, color: 'rgba(245,241,234,0.65)', lineHeight: 1.4, maxWidth: 360 }}>
              &ldquo;Our team is with you from onboarding through launch — and beyond.&rdquo;
            </div>
          </div>
        </div>

        {/* Form */}
        <div
          style={{
            padding: 'clamp(28px, 4vw, 44px)',
            background: 'rgba(28,25,23,0.66)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(245,241,234,0.08)',
            borderRadius: 14,
            boxShadow: '0 40px 80px -30px rgba(0,0,0,0.65)',
            maxWidth: 480,
            justifySelf: 'end',
            width: '100%',
          }}
        >
          {stage === 'enter' && (
            <>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12, fontWeight: 700 }}>
                Sign in
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 0.95, margin: '0 0 10px', letterSpacing: 0.3 }}>
                Welcome back.
              </h2>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 16, color: 'rgba(245,241,234,0.7)', margin: '0 0 28px', lineHeight: 1.5 }}>
                Enter the email your studio uses — we&rsquo;ll send you a sign-in link.
              </p>
              <form onSubmit={submit}>
                <label style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#9b9388', marginBottom: 8 }}>
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourcompany.com"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(12,11,10,0.6)',
                    border: '1px solid rgba(245,241,234,0.12)',
                    borderRadius: 8,
                    color: '#f5f1ea',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 15,
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    marginTop: 18,
                    padding: '15px 0',
                    background: 'var(--accent)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 14px 30px -12px rgba(228,36,44,0.6)',
                  }}
                >
                  Send sign-in link
                </button>
              </form>
              <div style={{ marginTop: 24, fontFamily: 'var(--font-sans)', fontSize: 11, color: '#7a7368', textAlign: 'center', lineHeight: 1.6 }}>
                Trouble signing in?{' '}
                <a style={{ color: '#f5f1ea', cursor: 'pointer' }}>Talk to your producer</a>
              </div>
            </>
          )}

          {stage === 'sent' && (
            <>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12, fontWeight: 700 }}>
                Check your inbox
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 1, margin: '0 0 10px', letterSpacing: 0.3 }}>
                We sent you a code.
              </h2>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'rgba(245,241,234,0.75)', margin: '0 0 28px', lineHeight: 1.5 }}>
                Open the email at <strong style={{ color: '#f5f1ea', fontStyle: 'normal' }}>{email}</strong> and paste the 6-character code below. The link inside works too.
              </p>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', marginBottom: 20 }}>
                {code.map((c, i) => (
                  <input
                    key={i}
                    id={'lc-' + i}
                    value={c}
                    onChange={(e) => onCode(i, e.target.value)}
                    maxLength={1}
                    style={{
                      width: '100%',
                      height: 54,
                      textAlign: 'center',
                      background: 'rgba(12,11,10,0.6)',
                      border: '1px solid rgba(245,241,234,0.12)',
                      borderRadius: 8,
                      color: '#f5f1ea',
                      fontFamily: 'var(--font-display)',
                      fontSize: 28,
                      letterSpacing: 2,
                      outline: 'none',
                    }}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <button
                  onClick={() => setStage('enter')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#9b9388',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 11,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                  }}
                >
                  ← change email
                </button>
                <button
                  onClick={() => { void finish(); }}
                  style={{
                    padding: '10px 18px',
                    background: 'transparent',
                    color: '#f5f1ea',
                    border: '1px solid rgba(245,241,234,0.12)',
                    borderRadius: 999,
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                  }}
                >
                  Use sample account
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '18px clamp(20px, 5vw, 56px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(245,241,234,0.06)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#7a7368' }}>
          © 2026 Inside Success Studios
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy', 'Terms', 'Support'].map((l) => (
            <a key={l} style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#7a7368', cursor: 'pointer' }}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
