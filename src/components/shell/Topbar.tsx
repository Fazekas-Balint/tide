'use client';

import { usePathname } from 'next/navigation';
import { useStore, useLiveNow } from '@/lib/store';
import { currentUser } from '@/lib/seed';
import { formatClock } from '@/lib/format';

const titles: Record<string, string> = {
  '/':          'Timer',
  '/timesheet': 'Timesheet',
  '/projects':  'Projects',
  '/reports':   'Reports',
  '/team':      'Team',
  '/settings':  'Settings'
};

export function Topbar() {
  const pathname = usePathname();
  const title = titles[pathname] ?? 'Tide';
  const { timer, projects } = useStore();
  const now = useLiveNow();

  const runningSecs = timer ? Math.round((now - new Date(timer.startedAt).getTime()) / 1000) : 0;
  const project = timer ? projects.find((p) => p.id === timer.projectId) : null;

  return (
    <header className="sticky top-0 z-30 h-14 bg-surface/95 backdrop-blur border-b border-border">
      <div className="h-full px-6 flex items-center justify-between gap-4">
        <h1 className="text-[15px] font-semibold text-ink">{title}</h1>

        {timer && project && (
          <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-md bg-tide-soft text-tide-ink">
            <span className="t-pulse-dot" />
            <span className="text-sm font-medium truncate max-w-[220px]">{project.name}</span>
            <span className="t-timer-digit text-sm font-semibold">{formatClock(runningSecs)}</span>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button aria-label="Notifications" className="grid h-8 w-8 place-items-center rounded-md hover:bg-canvas-2 text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <img src={currentUser.avatarUrl} alt="" className="h-7 w-7 rounded-full object-cover" />
        </div>
      </div>
    </header>
  );
}
