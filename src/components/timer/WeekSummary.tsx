'use client';

import { useStore } from '@/lib/store';
import { currentUser } from '@/lib/seed';
import { formatDuration } from '@/lib/format';

/** A "week to date" summary strip — 5 KPI blocks. */
export function WeekSummary() {
  const { entries, projects } = useStore();

  const week = entries.filter((e) => e.userId === currentUser.id && e.startedAt >= '2026-06-29');
  const totalSecs = week.reduce((s, e) => s + e.seconds, 0);
  const billableSecs = week.reduce((s, e) => {
    const p = projects.find((p) => p.id === e.projectId);
    return s + (p?.billable ? e.seconds : 0);
  }, 0);
  const projectsWorked = new Set(week.map((e) => e.projectId)).size;
  const entriesCount = week.length;
  const avgPerDay = totalSecs / 5;

  const items = [
    { label: 'This week',      value: formatDuration(totalSecs) },
    { label: 'Billable',       value: formatDuration(billableSecs), highlight: true },
    { label: 'Projects',       value: String(projectsWorked) },
    { label: 'Entries',        value: String(entriesCount) },
    { label: 'Daily average',  value: formatDuration(Math.round(avgPerDay)) }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {items.map((it) => (
        <div key={it.label} className="t-card p-4">
          <div className="text-[0.68rem] uppercase tracking-widest text-muted">{it.label}</div>
          <div className={`mt-2 t-timer-digit text-2xl font-semibold ${it.highlight ? 'text-tide' : 'text-ink'}`}>
            {it.value}
          </div>
        </div>
      ))}
    </div>
  );
}
