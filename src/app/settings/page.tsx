import { currentUser } from '@/lib/seed';

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-3xl mx-auto">
      <header>
        <h2 className="text-2xl font-semibold text-ink">Settings</h2>
        <p className="mt-1 text-sm text-muted">Account, preferences, and integrations.</p>
      </header>

      <section className="t-card p-6">
        <h3 className="text-sm font-semibold text-ink">Account</h3>
        <div className="mt-4 flex items-center gap-4">
          <img src={currentUser.avatarUrl} alt="" className="h-14 w-14 rounded-full object-cover" />
          <div className="flex-1">
            <input defaultValue={currentUser.name} className="t-input" />
            <input defaultValue={currentUser.email} className="t-input mt-2" />
          </div>
        </div>
      </section>

      <section className="t-card p-6">
        <h3 className="text-sm font-semibold text-ink">Tracking preferences</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {[
            { label: 'Idle detection',  hint: 'Pause the timer if the mouse and keyboard are quiet for 10 min.', on: true  },
            { label: 'Pomodoro alerts', hint: 'Ping me every 25 min while a timer is running.',                 on: false },
            { label: 'Weekly digest',   hint: 'Email a Friday summary of the week\'s hours.',                    on: true  },
            { label: 'iCal feed',       hint: 'Publish tracked time as a subscribable calendar URL.',            on: true  }
          ].map((r) => (
            <li key={r.label} className="flex items-start justify-between gap-4 py-2">
              <div>
                <div className="font-medium text-ink">{r.label}</div>
                <div className="text-xs text-muted mt-0.5">{r.hint}</div>
              </div>
              <div className={`h-6 w-11 rounded-full transition-colors relative ${r.on ? 'bg-tide' : 'bg-border'}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${r.on ? 'left-[calc(100%-1.375rem)]' : 'left-0.5'}`} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="t-card p-6">
        <h3 className="text-sm font-semibold text-ink">Integrations</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {['Xero', 'QuickBooks', 'Slack', 'Google Calendar', 'Linear', 'Zapier'].map((i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-border-2 p-3">
              <span className="text-sm font-medium text-ink">{i}</span>
              <button className="t-btn t-btn--ghost">Connect</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
