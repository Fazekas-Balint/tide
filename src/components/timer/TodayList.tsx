'use client';

import { useStore } from '@/lib/store';
import { formatDuration } from '@/lib/format';
import { format, parseISO } from 'date-fns';
import { currentUser } from '@/lib/seed';

/** The vertical list of "today's" entries — grouped, with totals. */
export function TodayList() {
  const { entries, projects } = useStore();

  // "today" for the demo is Friday of the seed week — most recent seed date.
  const anchor = '2026-07-03';

  const todays = entries.filter(
    (e) => e.userId === currentUser.id && e.startedAt.startsWith(anchor)
  );

  const total = todays.reduce((s, e) => s + e.seconds, 0);
  const billable = todays.reduce((s, e) => {
    const p = projects.find((p) => p.id === e.projectId);
    return s + (p?.billable ? e.seconds : 0);
  }, 0);

  return (
    <section className="t-card overflow-hidden">
      <header className="p-4 border-b border-border-2 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-ink">Friday, 3 Jul</h3>
          <p className="text-xs text-muted mt-0.5">Today so far</p>
        </div>
        <div className="flex items-center gap-6 text-xs">
          <div>
            <div className="text-muted uppercase tracking-widest">Total</div>
            <div className="mt-0.5 t-timer-digit text-lg font-semibold text-ink">{formatDuration(total)}</div>
          </div>
          <div>
            <div className="text-muted uppercase tracking-widest">Billable</div>
            <div className="mt-0.5 t-timer-digit text-lg font-semibold text-tide">{formatDuration(billable)}</div>
          </div>
        </div>
      </header>

      {todays.length === 0 ? (
        <div className="p-10 text-center text-sm text-muted">
          Nothing tracked today yet. Start the timer and this list will fill up.
        </div>
      ) : (
        <ul className="divide-y divide-border-2">
          {todays.map((e) => {
            const p = projects.find((p) => p.id === e.projectId)!;
            return (
              <li key={e.id} className="px-4 py-3 flex items-center gap-4 hover:bg-canvas-2/40 transition-colors group">
                <span className="h-6 w-1 rounded-full shrink-0" style={{ background: p.colour }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink truncate">
                    {e.note || <span className="text-muted italic">Untitled</span>}
                  </div>
                  <div className="mt-0.5 text-xs text-muted truncate">
                    {p.name}
                  </div>
                </div>
                <div className="hidden sm:block text-xs text-muted tabular-nums whitespace-nowrap">
                  {e.endedAt && `${format(parseISO(e.startedAt), 'HH:mm')} → ${format(parseISO(e.endedAt), 'HH:mm')}`}
                </div>
                <div className="t-timer-digit text-sm font-medium text-ink w-20 text-right tabular-nums">
                  {formatDuration(e.seconds)}
                </div>
                <button aria-label="Resume" className="opacity-0 group-hover:opacity-100 transition-opacity text-tide hover:text-tide-ink">
                  <svg width="14" height="14" viewBox="0 0 10 12" fill="currentColor"><polygon points="0,0 10,6 0,12" /></svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
