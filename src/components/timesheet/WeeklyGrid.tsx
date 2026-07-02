'use client';

import { useStore } from '@/lib/store';
import { currentUser } from '@/lib/seed';
import { formatDuration } from '@/lib/format';

const days = [
  { key: '2026-06-29', label: 'Mon', short: '29' },
  { key: '2026-06-30', label: 'Tue', short: '30' },
  { key: '2026-07-01', label: 'Wed', short: '1',  today: true },
  { key: '2026-07-02', label: 'Thu', short: '2' },
  { key: '2026-07-03', label: 'Fri', short: '3' },
  { key: '2026-07-04', label: 'Sat', short: '4' },
  { key: '2026-07-05', label: 'Sun', short: '5' }
];

export function WeeklyGrid() {
  const { entries, projects } = useStore();

  const mine = entries.filter((e) => e.userId === currentUser.id);

  const byProject = projects.map((p) => {
    const perDay = days.map((d) => {
      const secs = mine
        .filter((e) => e.projectId === p.id && e.startedAt.startsWith(d.key))
        .reduce((s, e) => s + e.seconds, 0);
      return { ...d, secs };
    });
    const total = perDay.reduce((s, d) => s + d.secs, 0);
    return { project: p, perDay, total };
  }).filter((row) => row.total > 0);

  const dailyTotals = days.map((d) =>
    mine.filter((e) => e.startedAt.startsWith(d.key)).reduce((s, e) => s + e.seconds, 0)
  );
  const weekTotal = dailyTotals.reduce((s, n) => s + n, 0);
  const maxCell = Math.max(1, ...byProject.flatMap((r) => r.perDay.map((d) => d.secs)));

  return (
    <div className="t-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="text-left border-b border-border-2">
              <th className="p-4 text-xs uppercase tracking-widest text-muted font-medium w-[280px]">Project</th>
              {days.map((d) => (
                <th key={d.key} className={`p-3 text-xs font-medium ${d.today ? 'text-tide' : 'text-muted'}`}>
                  <div className="uppercase tracking-widest">{d.label}</div>
                  <div className={`mt-0.5 text-base ${d.today ? 'text-tide' : 'text-ink-2'}`}>{d.short}</div>
                </th>
              ))}
              <th className="p-3 text-xs uppercase tracking-widest text-muted font-medium text-right pr-5">Total</th>
            </tr>
          </thead>
          <tbody>
            {byProject.map((row) => (
              <tr key={row.project.id} className="border-b border-border-2 hover:bg-canvas-2/40 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: row.project.colour }} />
                    <div className="min-w-0">
                      <div className="font-medium text-ink truncate">{row.project.name}</div>
                      <div className="text-xs text-muted truncate">{row.project.client}</div>
                    </div>
                  </div>
                </td>
                {row.perDay.map((d) => {
                  const intensity = d.secs / maxCell;
                  return (
                    <td key={d.key} className="p-2 text-center">
                      {d.secs > 0 ? (
                        <div
                          className="rounded-md py-2 px-1 font-medium tabular-nums transition-colors"
                          style={{
                            background: `rgba(13, 148, 136, ${0.1 + intensity * 0.35})`,
                            color: '#042f2e'
                          }}
                        >
                          {formatDuration(d.secs)}
                        </div>
                      ) : (
                        <span className="text-muted-2 text-xs">–</span>
                      )}
                    </td>
                  );
                })}
                <td className="p-4 text-right tabular-nums font-semibold text-ink pr-5">
                  {formatDuration(row.total)}
                </td>
              </tr>
            ))}
            <tr className="bg-canvas-2/60 font-medium">
              <td className="p-4 text-ink text-sm uppercase tracking-widest">Daily total</td>
              {dailyTotals.map((s, i) => (
                <td key={i} className="p-4 text-center tabular-nums text-ink-2">
                  {s > 0 ? formatDuration(s) : '–'}
                </td>
              ))}
              <td className="p-4 text-right tabular-nums font-bold text-ink pr-5 t-timer-digit">
                {formatDuration(weekTotal)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
