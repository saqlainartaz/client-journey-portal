'use client';

import { useApp } from '@/components/portal/AppContext';
import { Icon } from '@/components/portal/Icon';
import { Pill, type PillTone } from '@/components/portal/Pill';
import type { DocumentEntry, DocStatus } from '@/lib/portal-data';

function toneForStatus(status: DocStatus): PillTone {
  if (status === 'signed') return 'green';
  if (status === 'review' || status === 'awaiting') return 'red';
  return 'neutral';
}

function typeColor(type: DocumentEntry['type']): string {
  if (type === 'PDF') return 'var(--accent)';
  if (type === 'DOCX') return '#56b9c4';
  return '#e6a040';
}

function DocRow({ doc }: { doc: DocumentEntry }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto auto',
        gap: 14,
        alignItems: 'center',
        padding: '12px 14px',
        borderRadius: 10,
        background: 'rgba(245,241,234,0.03)',
        border: '1px solid rgba(245,241,234,0.06)',
      }}
    >
      <div
        style={{
          width: 36,
          height: 46,
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0e0d0c',
          border: '1px solid rgba(245,241,234,0.08)',
          fontFamily: 'var(--font-sans)',
          fontSize: 9,
          fontWeight: 800,
          letterSpacing: 1,
          color: typeColor(doc.type),
        }}
      >
        {doc.type}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600 }}>{doc.name}</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388' }}>
          {doc.pages} pages · {doc.size} · updated {doc.updated}
        </div>
      </div>
      <Pill tone={toneForStatus(doc.status)}>{doc.status}</Pill>
      <button
        type="button"
        aria-label={`Download ${doc.name}`}
        style={{ background: 'transparent', border: 'none', color: '#f5f1ea', cursor: 'pointer' }}
      >
        <Icon name="download" size={14} />
      </button>
    </div>
  );
}

export function AttachmentsCard({ docs }: { docs: DocumentEntry[] }) {
  const app = useApp();
  // Filter out LINK rows: their data shape (no pages, size='External') would render as
  // "undefined pages · External · updated …" — a prototype rendering bug we don't reproduce.
  // LINK rows belong on the Documents page (next phase), which handles them explicitly.
  const fileDocs = docs.filter((d) => d.type !== 'LINK');
  if (fileDocs.length === 0) return null;

  return (
    <section
      className="resp-card-pad"
      style={{
        padding: '30px 34px',
        borderRadius: 14,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, flexWrap: 'wrap', gap: 8 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
            Documents
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 28px)', margin: 0, letterSpacing: 0.3 }}>
            For this step
          </h2>
        </div>
        <button
          type="button"
          onClick={() => app.goto('documents')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#f5f1ea',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          All documents →
        </button>
      </div>
      <div style={{ display: 'grid', gap: 10 }}>
        {fileDocs.map((d) => (
          <DocRow key={d.id} doc={d} />
        ))}
      </div>
    </section>
  );
}
