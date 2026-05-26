'use client';

import { useApp } from '@/components/portal/AppContext';
import { JOURNEY } from '@/lib/portal-data';
import { ActivitiesAhead } from './ActivitiesAhead';
import { DashCover } from './DashCover';
import { DeliverablesSummary } from './DeliverablesSummary';
import { JourneyStepper, type SteppedJourneyStep } from './JourneyStepper';
import { SupportFoot } from './SupportFoot';

export function Dashboard() {
  const app = useApp();
  const currentIndex = Math.max(0, JOURNEY.findIndex((s) => s.id === app.currentStepId));
  const steps: SteppedJourneyStep[] = JOURNEY.map((s, i) => ({
    ...s,
    status: i < currentIndex ? 'done' : i === currentIndex ? 'active' : 'queued',
  }));
  const current = steps[currentIndex];
  const doneCount = currentIndex;
  const totalSteps = steps.length;
  const pct = Math.round(((doneCount + 0.4) / totalSteps) * 100);

  return (
    <>
      <DashCover current={current} currentIndex={currentIndex} totalSteps={totalSteps} pct={pct} doneCount={doneCount} />
      <JourneyStepper steps={steps} />
      <ActivitiesAhead steps={steps} currentIndex={currentIndex} />
      <DeliverablesSummary currentIndex={currentIndex} />
      <SupportFoot />
    </>
  );
}
