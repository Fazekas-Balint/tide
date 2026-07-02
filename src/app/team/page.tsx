'use client';

import { useStore } from '@/lib/store';
import { team } from '@/lib/seed';
import { formatDuration } from '@/lib/format';

export default function TeamPage() {
  const { entries, projects } = useStore();

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      <header>
        <h2 className="text-2xl font-semibold text-ink">Team</h2>
        <p className="mt-1 text-sm text-muted">Where the whole studio is spending its week.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {team.map((m) => {
          const mine = entries.filter((e) => e.userId === m.id);
          const totalSecs = mine.reduce((s, e) => s + e.seconds, 0);
          const billableSecs = mine.reduce((s, e) => {
            const p = projects.find((p) => p.id === e.projectId);
            return s + (p?.billable ? e.seconds : 0);
          }, 0);
          const util = totalSecs > 0 ? Math.round((billableSecs / totalSecs) * 100) : 0;
          const projectsThisWeek = new Set(mine.map((e) => e.projectId)).size;

          return (
            <article key={m.id} className="t-card p-5">
              <div className="flex items-center gap-3">
                <img src={m.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-ink">{m.name}</div>
                  <div className="text-xs text-muted">{m.email}</div>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Tracked this week</dt>
                  <dd className="tabular-nums font-medium text-ink">{formatDuration(totalSecs)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Billable</dt>
                  <dd className="tabular-nums font-medium text-tide">{formatDuration(billableSecs)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Utilisation</dt>
                  <dd className="tabular-nums font-medium text-ink">{util}%</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Projects touched</dt>
                  <dd className="tabular-nums font-medium text-ink">{projectsThisWeek}</dd>
                </div>
              </dl>

              <div className="mt-4 h-1.5 rounded-full bg-canvas-2 overflow-hidden">
                <div className="h-full bg-tide" style={{ width: `${util}%` }} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
