import { LiveTimer } from '@/components/timer/LiveTimer';
import { TodayList } from '@/components/timer/TodayList';
import { WeekSummary } from '@/components/timer/WeekSummary';

export default function TimerPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Good afternoon.</h2>
          <p className="mt-1 text-sm text-muted">Track a session, review the day, look at the week.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="t-btn t-btn--ghost">+ Manual entry</button>
        </div>
      </header>

      <LiveTimer />

      <WeekSummary />

      <TodayList />
    </div>
  );
}
