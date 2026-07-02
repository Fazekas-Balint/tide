'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore, useLiveNow } from '@/lib/store';
import { formatClock } from '@/lib/format';

export function LiveTimer() {
  const { timer, projects, startTimer, stopTimer } = useStore();
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '');
  const [note, setNote] = useState('');

  const now = useLiveNow();
  const runningSecs = timer ? Math.max(0, Math.round((now - new Date(timer.startedAt).getTime()) / 1000)) : 0;
  const runningProject = timer ? projects.find((p) => p.id === timer.projectId) : null;

  const start = () => {
    if (!projectId) return;
    startTimer({ projectId, taskId: null, note });
    setNote('');
  };

  return (
    <section className="t-card p-6 md:p-8">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
            {timer ? (
              <>
                <span className="t-pulse-dot" />
                <span className="text-tide">Timer running</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-muted-2" />
                <span>Stopped</span>
              </>
            )}
          </div>

          <motion.div
            key={String(!!timer)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 t-timer-digit text-5xl md:text-7xl font-semibold text-ink"
          >
            {timer ? formatClock(runningSecs) : '00:00:00'}
          </motion.div>

          <div className="mt-3 text-sm text-muted min-h-[1.2rem]">
            {timer && runningProject ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: runningProject.colour }} />
                <span className="text-ink-2 font-medium">{runningProject.name}</span>
                {timer.note && <span> · {timer.note}</span>}
              </span>
            ) : (
              'Pick a project and hit start.'
            )}
          </div>
        </div>

        <div className="w-full md:w-auto flex flex-col md:flex-row gap-3">
          <select
            value={timer ? timer.projectId : projectId}
            onChange={(e) => setProjectId(e.target.value)}
            disabled={!!timer}
            className="t-input min-w-[220px] appearance-none pr-8 disabled:opacity-70"
            style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\'><path d=\'M1 1l5 5 5-5\' stroke=\'%23636971\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg>")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
          >
            {projects.filter((p) => !p.archived).map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <input
            value={timer ? timer.note : note}
            onChange={(e) => setNote(e.target.value)}
            disabled={!!timer}
            placeholder="What are you working on?"
            className="t-input flex-1 min-w-[240px] disabled:opacity-70"
          />

          {timer ? (
            <button onClick={stopTimer} className="t-btn t-btn--primary min-w-[110px] justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden><rect width="10" height="10" rx="1" /></svg>
              Stop
            </button>
          ) : (
            <button onClick={start} className="t-btn t-btn--tide min-w-[110px] justify-center">
              <svg width="10" height="10" viewBox="0 0 10 12" fill="currentColor" aria-hidden><polygon points="0,0 10,6 0,12" /></svg>
              Start
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
