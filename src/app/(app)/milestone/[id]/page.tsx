import Link from 'next/link';
import { MilestoneDetail } from '@/components/milestone/MilestoneDetail';
import { isMilestoneId } from '@/lib/mock-data';

export default async function MilestonePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!isMilestoneId(id)) {
    return (
      <main
        style={{
          padding: '64px 32px',
          maxWidth: 960,
          margin: '0 auto',
          color: 'var(--paper-1)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 6vw, 72px)',
            lineHeight: 1,
            margin: 0,
            textTransform: 'uppercase',
          }}
        >
          Milestone not found
        </h1>
        <p style={{ marginTop: 24, color: 'var(--mute-1)', fontSize: 15 }}>
          We don&rsquo;t have a milestone with the id <code>{id}</code>.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link
            href="/dashboard"
            style={{
              color: 'var(--accent)',
              borderBottom: '1px solid var(--accent)',
              paddingBottom: 2,
            }}
          >
            ← Back to dashboard
          </Link>
        </p>
      </main>
    );
  }

  return <MilestoneDetail id={id} />;
}
