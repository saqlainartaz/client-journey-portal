'use client';

import { useState } from 'react';
import { useApp } from '@/components/portal/AppContext';
import { EmailSupportCard } from '@/components/portal/EmailSupportCard';
import { PageHeader } from '@/components/portal/PageHeader';
import { FAQTeaser } from './FAQTeaser';
import { Featured } from './Featured';
import { GuideRow } from './GuideRow';
import { GUIDES, STEP_TO_GUIDE, type GuideId } from './guides-data';

export function HowToPage() {
  const app = useApp();
  const featuredId: GuideId = STEP_TO_GUIDE[app.currentStepId] ?? 'onboarding';
  const featured = GUIDES.find((g) => g.id === featuredId) ?? GUIDES[0];

  const [openId, setOpenId] = useState<GuideId | null>(null);

  return (
    <div className="resp-pad" style={{ padding: '40px clamp(20px, 5vw, 64px) 80px' }}>
      <PageHeader
        kicker="Guides & resources"
        title="How-to"
        sub="Practical, plain-English guides for every stage of your client journey. We add to this library as you move through the steps."
      />

      <Featured guide={featured} />

      <div
        className="resp-stack"
        style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 32, alignItems: 'flex-start' }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: '#9b9388',
              marginBottom: 6,
              marginTop: 32,
            }}
          >
            All guides
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(26px, 3.4vw, 34px)',
              margin: '0 0 22px',
              letterSpacing: 0.3,
            }}
          >
            Every topic, in order of your journey
          </h2>

          <div style={{ display: 'grid', gap: 12 }}>
            {GUIDES.map((g) => (
              <GuideRow
                key={g.id}
                guide={g}
                open={openId === g.id}
                onToggle={() => setOpenId(openId === g.id ? null : g.id)}
                highlight={g.id === featuredId}
              />
            ))}
          </div>
        </div>

        <aside style={{ position: 'sticky', top: 96, display: 'grid', gap: 20, marginTop: 32 }}>
          <FAQTeaser />
          <EmailSupportCard variant="full" kicker="Can’t find what you need" title="Just email us" />
        </aside>
      </div>
    </div>
  );
}
