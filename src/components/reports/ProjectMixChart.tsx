'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useStore } from '@/lib/store';
import { formatDuration } from '@/lib/format';

export function ProjectMixChart() {
  const { entries, projects } = useStore();
  const data = projects.map((p) => {
    const secs = entries.filter((e) => e.projectId === p.id).reduce((s, e) => s + e.seconds, 0);
    return { name: p.client, colour: p.colour, value: secs };
  }).filter((d) => d.value > 0);

  return (
    <div className="flex items-center gap-6">
      <div className="h-[220px] w-[220px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={64}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.colour} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v: number, _n, e) => [formatDuration(v), (e.payload as { name: string }).name]}
              contentStyle={{ background: 'white', border: '1px solid #e4e8ec', borderRadius: 8, fontSize: 12 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex-1 space-y-2 text-sm">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 min-w-0">
              <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: d.colour }} />
              <span className="text-ink-2 truncate">{d.name}</span>
            </span>
            <span className="text-muted tabular-nums">{formatDuration(d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
