'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/mock-auth';
import { CURRENT_STEP_ID, type MilestoneId } from '@/lib/mock-data';
import { CLIENT, type PackageTier } from '@/lib/portal-data';

// Mirrors the prototype's view names so existing nav highlighting logic ports 1:1.
export type AppView =
  | 'dashboard'
  | 'milestone'
  | 'activities'
  | 'deliverables'
  | 'documents'
  | 'howto';

const PATH_FOR: Record<AppView, string> = {
  dashboard: '/dashboard',
  milestone: '/milestone/review',
  activities: '/activities',
  deliverables: '/deliverables',
  documents: '/documents',
  howto: '/howto',
};

function viewFromPath(pathname: string): AppView {
  if (pathname.startsWith('/milestone')) return 'milestone';
  if (pathname.startsWith('/activities')) return 'activities';
  if (pathname.startsWith('/deliverables')) return 'deliverables';
  if (pathname.startsWith('/documents')) return 'documents';
  if (pathname.startsWith('/howto')) return 'howto';
  return 'dashboard';
}

type AppContextValue = {
  view: AppView;
  currentStepId: MilestoneId;
  packageName: PackageTier;
  goto: (view: AppView) => void;
  openMilestone: (id: MilestoneId) => void;
  signOut: () => void;
  submitOpen: boolean;
  setSubmitOpen: (open: boolean) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const { signOut } = useAuth();
  const [submitOpen, setSubmitOpen] = useState(false);

  const value = useMemo<AppContextValue>(
    () => ({
      view: viewFromPath(pathname),
      currentStepId: CURRENT_STEP_ID,
      packageName: CLIENT.package,
      goto: (v) => router.push(PATH_FOR[v]),
      openMilestone: (id) => router.push(`/milestone/${id}`),
      signOut,
      submitOpen,
      setSubmitOpen,
    }),
    [pathname, router, signOut, submitOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
