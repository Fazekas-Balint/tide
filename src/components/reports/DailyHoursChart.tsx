'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useStore } from '@/lib/store';
import { currentUser } from '@/lib/seed';
import { formatDuration } from '@/lib/format';

const days = [
  { key: '2026-06-29', label: 'Mon' },
  { key: '2026-06-30', label: 'Tue' },
  { key: '2026-07-01', label: 'Wed' },
  { key: '2026-07-02', label: 'Thu' },
  { key: '2026-07-03', label: 'Fri' },
  { key: '2026-07-04', label: 'Sat' },
  { key: '2026-07-05', label: 'Sun' }
];

export function DailyHoursChart() {
  const { entries } = useStore();
  const data = days.map((d) => {
    const secs = entries
      .filter((e) => e.userId === currentUser.id && e.startedAt.startsWith(d.key))
      .reduce((s, e) => s + e.seconds, 0);
    return { day: d.label, hours: Number((secs / 3600).toFixed(2)) };
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 12, right: 8, bottom: 0, left: -12 }}>
        <CartesianGrid stroke="#ebeef1" strokeDasharray="2 4" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#98a5ad' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#98a5ad' }} axisLine={false} tickLine={false} width={30} />
        <Tooltip
          formatter={(v: number) => [formatDuration(Math.round(v * 3600)), 'Tracked']}
          contentStyle={{ background: 'white', border: '1px solid #e4e8ec', borderRadius: 8, fontSize: 12 }}
        />
        <Bar dataKey="hours" fill="#0d9488" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
