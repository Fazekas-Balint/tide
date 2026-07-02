import { ProjectMixChart } from '@/components/reports/ProjectMixChart';
import { DailyHoursChart } from '@/components/reports/DailyHoursChart';

export default function ReportsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Reports</h2>
          <p className="mt-1 text-sm text-muted">Where the hours went this week.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="t-input" defaultValue="week">
            <option value="today">Today</option>
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="quarter">This quarter</option>
          </select>
          <button className="t-btn t-btn--ghost">Export CSV</button>
          <button className="t-btn t-btn--ghost">iCal</button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="t-card p-5">
          <h3 className="text-sm font-semibold text-ink">Project mix</h3>
          <p className="text-xs text-muted mt-0.5">Hours per client this week</p>
          <div className="mt-6">
            <ProjectMixChart />
          </div>
        </section>

        <section className="t-card p-5">
          <h3 className="text-sm font-semibold text-ink">Daily hours</h3>
          <p className="text-xs text-muted mt-0.5">Your tracked time, per day</p>
          <div className="mt-4 h-[260px]">
            <DailyHoursChart />
          </div>
        </section>
      </div>

      <section className="t-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-ink">Invoice preview</h3>
            <p className="text-xs text-muted mt-0.5">Draft — Northline Foods · June 2026</p>
          </div>
          <button className="t-btn t-btn--tide">Generate invoice</button>
        </div>
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="text-left border-b border-border-2 text-xs uppercase tracking-widest text-muted">
              <th className="pb-3">Line item</th>
              <th className="pb-3 tabular-nums text-right w-24">Hours</th>
              <th className="pb-3 tabular-nums text-right w-24">Rate</th>
              <th className="pb-3 tabular-nums text-right w-28">Amount</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Implementation',    hours: 7.5, rate: 95 },
              { label: 'Client meetings',   hours: 2,   rate: 95 },
              { label: 'Planning + standup',hours: 1,   rate: 95 }
            ].map((r) => (
              <tr key={r.label} className="border-b border-border-2 last:border-b-0">
                <td className="py-3 text-ink">{r.label}</td>
                <td className="py-3 text-right tabular-nums">{r.hours.toFixed(1)}</td>
                <td className="py-3 text-right tabular-nums">€{r.rate}</td>
                <td className="py-3 text-right tabular-nums font-medium">€{(r.hours * r.rate).toFixed(0)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={3} className="pt-4 text-right text-xs uppercase tracking-widest text-muted">Subtotal</td>
              <td className="pt-4 text-right tabular-nums font-bold text-lg text-ink">€998</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
