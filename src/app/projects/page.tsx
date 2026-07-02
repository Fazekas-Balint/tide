'use client';

import { useStore } from '@/lib/store';
import { formatDuration, money } from '@/lib/format';
import { currentUser } from '@/lib/seed';

export default function ProjectsPage() {
  const { projects, entries } = useStore();

  const rows = projects.map((p) => {
    const own = entries.filter((e) => e.projectId === p.id);
    const secs = own.reduce((s, e) => s + e.seconds, 0);
    const value = (secs / 3600) * p.hourlyRate;
    const budget = p.budgetHours ? Math.min(1, secs / 3600 / p.budgetHours) : 0;
    const owned = own.some((e) => e.userId === currentUser.id);
    return { p, secs, value, budget, contributors: new Set(own.map((e) => e.userId)).size, owned };
  });

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Projects</h2>
          <p className="mt-1 text-sm text-muted">Everything the studio is working on.</p>
        </div>
        <button className="t-btn t-btn--tide">+ New project</button>
      </header>

      <div className="t-card overflow-hidden">
        <div className="grid grid-cols-12 items-center p-3 border-b border-border-2 bg-canvas-2/50 text-xs uppercase tracking-widest text-muted font-medium">
          <div className="col-span-5">Project</div>
          <div className="col-span-2">Rate</div>
          <div className="col-span-3">Hours / budget</div>
          <div className="col-span-2 text-right pr-2">Value</div>
        </div>
        <ul>
          {rows.map(({ p, secs, value, budget, contributors }) => (
            <li key={p.id} className="grid grid-cols-12 items-center p-4 border-b border-border-2 last:border-b-0 hover:bg-canvas-2/40 transition-colors">
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <span className="h-8 w-1.5 rounded-full shrink-0" style={{ background: p.colour }} />
                <div className="min-w-0">
                  <div className="font-medium text-ink truncate">{p.name}</div>
                  <div className="text-xs text-muted truncate">
                    {p.client} · {contributors} contributor{contributors === 1 ? '' : 's'}
                  </div>
                </div>
              </div>
              <div className="col-span-2 text-sm text-ink-2 tabular-nums">
                {p.billable ? `${money(p.hourlyRate)}/h` : <span className="text-muted italic">Non-billable</span>}
              </div>
              <div className="col-span-3">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-ink-2 tabular-nums font-medium">{formatDuration(secs)}</span>
                  <span className="text-muted tabular-nums">
                    {p.budgetHours ? `of ${p.budgetHours}h` : '—'}
                  </span>
                </div>
                {p.budgetHours && (
                  <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2 overflow-hidden">
                    <div className={`h-full transition-all ${budget > 0.9 ? 'bg-warn' : 'bg-tide'}`} style={{ width: `${budget * 100}%` }} />
                  </div>
                )}
              </div>
              <div className="col-span-2 text-right pr-2 tabular-nums font-semibold text-ink">
                {p.billable ? money(value) : '—'}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
