import type { ReactNode } from 'react';
import { SubmitLinksModalSlot } from '@/components/submit-links/SubmitLinksModalSlot';
import { MobileBottomNav } from './MobileBottomNav';
import { ResponsiveStyles } from './ResponsiveStyles';
import { TopNav } from './TopNav';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: '#f5f1ea' }}>
      <ResponsiveStyles />
      <TopNav />
      <main style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>{children}</main>
      <MobileBottomNav />
      <SubmitLinksModalSlot />
    </div>
  );
}
