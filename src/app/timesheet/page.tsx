import { WeeklyGrid } from '@/components/timesheet/WeeklyGrid';

export default function TimesheetPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Timesheet</h2>
          <p className="mt-1 text-sm text-muted">The week at a glance, per project.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="t-btn t-btn--ghost">← Previous</button>
          <button className="t-btn t-btn--ghost">This week</button>
          <button className="t-btn t-btn--ghost">Next →</button>
        </div>
      </header>

      <WeeklyGrid />
    </div>
  );
}
