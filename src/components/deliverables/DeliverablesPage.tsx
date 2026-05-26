'use client';

import { useApp } from '@/components/portal/AppContext';
import { EmailSupportCard } from '@/components/portal/EmailSupportCard';
import {
  DELIVERABLES,
  JOURNEY,
  deliverableStatus,
  type Deliverable,
  type DeliverableStatus,
} from '@/lib/portal-data';
import { Card } from './Card';
import { EpisodeCard } from './EpisodeCard';
import { Hero } from './Hero';
import { ImportantToKnow } from './ImportantToKnow';
import { PhaseHeader } from './PhaseHeader';
import {
  CastPageMock,
  GraphicsMock,
  PosterMock,
  PressMock,
  ReelsMock,
  SocialMock,
  TrailerMock,
} from './mocks';

type WithStatus = Deliverable & { status: DeliverableStatus };

const cardHoverCss = `
  .deliv-card-linkable:hover {
    transform: translateY(-4px);
    border-color: rgba(228,36,44,0.40);
  }
`;

export function DeliverablesPage() {
  const app = useApp();
  const curIdx = JOURNEY.findIndex((s) => s.id === app.currentStepId);
  const items: WithStatus[] = DELIVERABLES.map((d) => ({ ...d, status: deliverableStatus(d, curIdx) }));
  const total = items.length;
  const delivered = items.filter((i) => i.status === 'delivered').length;
  const inReview = items.filter((i) => i.status === 'in-review').length;

  const byId = (id: string) => items.find((d) => d.id === id)!;
  const episode = byId('episode');
  const poster = byId('poster');
  const cast = byId('castpage');
  const press = byId('press');
  const graphics = byId('graphics');
  const trailer = byId('trailer');
  const reels = byId('reels');
  const social = byId('social');

  return (
    <div className="resp-pad" style={{ padding: '40px clamp(20px, 5vw, 64px) 80px' }}>
      <style>{cardHoverCss}</style>

      <Hero pkg={app.packageName} delivered={delivered} inReview={inReview} total={total} />

      <EpisodeCard d={episode} />

      <PhaseHeader
        n={1}
        kicker="Design"
        title="Built from your onboarding form"
        blurb="Poster, Cast Page, Press Release and brand graphics — reviewed and approved before they go final."
      />
      <div
        className="resp-stack-3"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 60 }}
      >
        <Card d={poster} mock={<PosterMock />} />
        <Card d={cast} mock={<CastPageMock />} />
        <Card d={press} mock={<PressMock />} />
        <Card d={graphics} mock={<GraphicsMock />} />
      </div>

      <PhaseHeader
        n={3}
        kicker="Post-launch"
        title="Cut from your approved episode"
        noRev
        blurb="Trailer, Reels and Social Clips are produced from the final approved episode. Delivered as final."
      />
      <div
        className="resp-stack-3"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 60 }}
      >
        <Card d={trailer} mock={<TrailerMock />} />
        <Card d={reels} mock={<ReelsMock />} />
        <Card d={social} mock={<SocialMock />} />
      </div>

      <div
        className="resp-stack"
        style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, alignItems: 'flex-start' }}
      >
        <ImportantToKnow />
        <EmailSupportCard variant="full" kicker="Question on a deliverable" title="Email us anytime" />
      </div>
    </div>
  );
}
