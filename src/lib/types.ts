export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  rate: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  colour: string;
  billable: boolean;
  hourlyRate: number;
  budgetHours: number | null;
  archived?: boolean;
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
}

/** A single time-tracked interval. */
export interface Entry {
  id: string;
  userId: string;
  projectId: string;
  taskId: string | null;
  note: string;
  /** ISO string. */
  startedAt: string;
  /** ISO string, or null while running. */
  endedAt: string | null;
  /** Precomputed on stop — seconds. Kept redundantly so lists don't recompute. */
  seconds: number;
}
