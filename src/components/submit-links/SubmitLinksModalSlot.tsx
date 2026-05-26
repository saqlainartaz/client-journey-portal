'use client';

import { useCallback } from 'react';
import { useApp } from '@/components/portal/AppContext';
import { SubmitLinksModal } from './SubmitLinksModal';

export function SubmitLinksModalSlot() {
  const app = useApp();
  const onClose = useCallback(() => app.setSubmitOpen(false), [app]);
  return <SubmitLinksModal open={app.submitOpen} onClose={onClose} />;
}
