'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Entry, Project } from './types';
import { seedEntries, currentUser, projects as seedProjects } from './seed';

/**
 * A minimal live-timer + entries store.
 *
 * Would be split into Drizzle-backed server actions + optimistic mutations in
 * the full-fat version. Kept in-context here so the whole demo runs client-side
 * with no infrastructure.
 */

export interface TimerState {
  projectId: string;
  taskId: string | null;
  note: string;
  startedAt: string;
}

type Store = {
  entries: Entry[];
  projects: Project[];
  timer: TimerState | null;
  startTimer: (init: Omit<TimerState, 'startedAt'>) => void;
  stopTimer: () => void;
  addEntry: (partial: Omit<Entry, 'id'>) => void;
  updateEntry: (id: string, partial: Partial<Entry>) => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>(seedEntries);
  const [timer, setTimer]     = useState<TimerState | null>(null);

  const value = useMemo<Store>(() => ({
    entries,
    projects: seedProjects,
    timer,
    startTimer: (init) => setTimer({ ...init, startedAt: new Date().toISOString() }),
    stopTimer: () => {
      if (!timer) return;
      const now = new Date();
      const startedAt = timer.startedAt;
      const seconds = Math.max(1, Math.round((now.getTime() - new Date(startedAt).getTime()) / 1000));
      const newEntry: Entry = {
        id: `e_${Math.floor(Math.random() * 1e6)}`,
        userId: currentUser.id,
        projectId: timer.projectId,
        taskId: timer.taskId,
        note: timer.note,
        startedAt,
        endedAt: now.toISOString(),
        seconds
      };
      setEntries((prev) => [newEntry, ...prev]);
      setTimer(null);
    },
    addEntry: (partial) => {
      const e: Entry = { ...partial, id: `e_${Math.floor(Math.random() * 1e6)}` };
      setEntries((prev) => [e, ...prev]);
    },
    updateEntry: (id, partial) => {
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...partial } : e)));
    }
  }), [entries, timer]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const s = useContext(StoreContext);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

/** A one-second clock exposed as an ISO string; components can `useLiveNow()` for the ticking timer. */
export function useLiveNow(): number {
  const [n, setN] = useState<number>(() => Date.now());
  const raf = useRef<number | null>(null);
  useEffect(() => {
    const tick = () => setN(Date.now());
    const id = setInterval(tick, 1000);
    return () => { clearInterval(id); if (raf.current) cancelAnimationFrame(raf.current); };
  }, []);
  return n;
}
