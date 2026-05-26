'use client';

import { useState } from 'react';
import { Icon } from '@/components/portal/Icon';
import { PageHeader } from '@/components/portal/PageHeader';
import { DOCUMENTS, type DocumentEntry } from '@/lib/portal-data';
import { ActionDocCard } from './ActionDocCard';
import { DocRow } from './DocRow';

type CategoryId = 'all' | 'review' | 'awaiting' | 'links' | 'signed' | 'shared';

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'review', label: 'Needs review' },
  { id: 'awaiting', label: 'Needs signature' },
  { id: 'links', label: 'Links' },
  { id: 'signed', label: 'Signed' },
  { id: 'shared', label: 'Reference' },
];

function applyFilter(doc: DocumentEntry, cat: CategoryId, q: string): boolean {
  if (cat === 'links' && doc.type !== 'LINK') return false;
  if (cat !== 'all' && cat !== 'shared' && cat !== 'links' && doc.status !== cat) return false;
  if (cat === 'shared' && !(doc.status === 'shared' || doc.status === 'signed')) return false;
  if (q && !doc.name.toLowerCase().includes(q.toLowerCase())) return false;
  return true;
}

export function DocumentsPage() {
  const [cat, setCat] = useState<CategoryId>('all');
  const [q, setQ] = useState('');

  const filtered = DOCUMENTS.filter((d) => applyFilter(d, cat, q));
  const needsAction = DOCUMENTS.filter((d) => d.status === 'review' || d.status === 'awaiting');

  return (
    <div className="resp-pad" style={{ padding: '40px clamp(20px, 5vw, 64px) 80px' }}>
      <PageHeader
        kicker="Your library"
        title="Documents"
        sub="Contracts, scripts, releases — everything your studio has shared with you."
      />

      {needsAction.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            Needs your attention
          </div>
          <div className="resp-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {needsAction.map((d) => (
              <ActionDocCard key={d.id} doc={d} />
            ))}
          </div>
        </section>
      )}

      {/* Filter bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 18,
          flexWrap: 'wrap',
          padding: '12px 14px',
          borderRadius: 999,
          background: '#1c1916',
          border: '1px solid rgba(245,241,234,0.08)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 8px',
            borderRight: '1px solid rgba(245,241,234,0.08)',
            paddingRight: 14,
          }}
        >
          <Icon name="search" size={14} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search documents…"
            aria-label="Search documents"
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f5f1ea',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              width: 200,
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
          {CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  cursor: 'pointer',
                  background: active ? 'var(--accent)' : 'transparent',
                  border: active ? '1px solid var(--accent)' : '1px solid rgba(245,241,234,0.10)',
                  color: active ? '#fff' : '#9b9388',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#7a7368' }}>
          {filtered.length} {filtered.length === 1 ? 'file' : 'files'}
        </div>
      </div>

      {/* Table */}
      <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(245,241,234,0.08)' }}>
        <div
          className="resp-hide-mobile"
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr 110px 130px 110px 80px',
            gap: 18,
            alignItems: 'center',
            padding: '14px 22px',
            background: '#181614',
            borderBottom: '1px solid rgba(245,241,234,0.08)',
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#7a7368',
          }}
        >
          <span />
          <span>Name</span>
          <span>Type</span>
          <span>Status</span>
          <span>Updated</span>
          <span>Size</span>
        </div>
        {filtered.map((d, i) => (
          <DocRow key={d.id} doc={d} last={i === filtered.length - 1} />
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              padding: '60px 22px',
              textAlign: 'center',
              color: '#7a7368',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 16,
              background: '#1c1916',
            }}
          >
            No documents match. Try a different filter or search.
          </div>
        )}
      </div>
    </div>
  );
}
