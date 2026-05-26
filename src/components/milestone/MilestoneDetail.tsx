'use client';

import { BackButton } from '@/components/portal/BackButton';
import { useApp } from '@/components/portal/AppContext';
import { EmailSupportCard } from '@/components/portal/EmailSupportCard';
import { Icon } from '@/components/portal/Icon';
import { type MilestoneId } from '@/lib/mock-data';
import { DOCUMENTS, JOURNEY } from '@/lib/portal-data';
import { AttachmentsCard } from './AttachmentsCard';
import { ChecklistCard } from './ChecklistCard';
import { CoversCard } from './CoversCard';
import { DeliverablesCard } from './DeliverablesCard';
import { ExpectationsCard } from './ExpectationsCard';
import { MilestoneHero, type MilestoneStatus } from './MilestoneHero';
import { NextUpCard } from './NextUpCard';
import { StepInJourney } from './StepInJourney';

const pillBtn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 14px',
  borderRadius: 999,
  background: 'transparent',
  color: '#f5f1ea',
  border: '1px solid rgba(245,241,234,0.10)',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 1.5,
  textTransform: 'uppercase',
};

export function MilestoneDetail({ id }: { id: MilestoneId }) {
  const app = useApp();

  const stepIdx = JOURNEY.findIndex((s) => s.id === id);
  const step = JOURNEY[stepIdx];
  const curIdx = JOURNEY.findIndex((s) => s.id === app.currentStepId);
  const status: MilestoneStatus =
    stepIdx < curIdx ? 'done' : stepIdx === curIdx ? 'active' : 'queued';
  const prev = stepIdx > 0 ? JOURNEY[stepIdx - 1] : undefined;
  const next = stepIdx < JOURNEY.length - 1 ? JOURNEY[stepIdx + 1] : undefined;

  const stepDocs = DOCUMENTS.filter((d) => d.stepId === step.id);
  const hasChecklist = !!step.subSteps;
  const hasCovers = !!step.covers;
  const hasDeliverables = !!step.deliverables;
  const hasAttachments = stepDocs.some((d) => d.type !== 'LINK');
  const fallbackToExpectations = !hasChecklist && !hasCovers && !hasDeliverables && !hasAttachments;

  return (
    <div className="resp-pad" style={{ padding: '20px clamp(20px, 5vw, 64px) 80px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 36,
          flexWrap: 'wrap',
        }}
      >
        <BackButton to="dashboard" />
        <div style={{ display: 'flex', gap: 8 }}>
          {prev && (
            <button type="button" onClick={() => app.openMilestone(prev.id)} style={pillBtn}>
              <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>
                <Icon name="arrow" size={11} />
              </span>
              <span className="resp-hide-mobile">Previous · {prev.short}</span>
            </button>
          )}
          {next && (
            <button type="button" onClick={() => app.openMilestone(next.id)} style={pillBtn}>
              <span className="resp-hide-mobile">Next · {next.short}</span>
              <Icon name="arrow" size={11} />
            </button>
          )}
        </div>
      </div>

      <MilestoneHero step={step} index={stepIdx + 1} total={JOURNEY.length} status={status} />

      <div
        className="resp-stack"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.55fr 1fr',
          gap: 32,
          marginTop: 36,
          alignItems: 'flex-start',
        }}
      >
        <div style={{ display: 'grid', gap: 32 }}>
          {hasChecklist && <ChecklistCard step={step} status={status} />}
          {hasCovers && <CoversCard step={step} />}
          {hasDeliverables && <DeliverablesCard step={step} />}
          {hasAttachments && <AttachmentsCard docs={stepDocs} />}
          {fallbackToExpectations && <ExpectationsCard step={step} />}
        </div>
        <aside style={{ display: 'grid', gap: 24, position: 'sticky', top: 96 }}>
          <StepInJourney index={stepIdx + 1} total={JOURNEY.length} />
          {next && <NextUpCard step={next} />}
          <EmailSupportCard variant="compact" kicker="Questions on this step?" title="We’re here." />
        </aside>
      </div>
    </div>
  );
}
