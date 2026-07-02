import type { User, Project, Task, Entry } from './types';

export const currentUser: User = {
  id: 'u_me',
  name: 'Alex M.',
  email: 'alex@studio.example',
  avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces&auto=format&q=80',
  rate: 95
};

export const team: User[] = [
  currentUser,
  {
    id: 'u_priya', name: 'Priya S.', email: 'priya@studio.example',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces&auto=format&q=80',
    rate: 110
  },
  {
    id: 'u_diego', name: 'Diego A.', email: 'diego@studio.example',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop&crop=faces&auto=format&q=80',
    rate: 85
  }
];

export const projects: Project[] = [
  { id: 'p_northline',  name: 'Northline — plant-04 rollout',    client: 'Northline Foods',  colour: '#0d9488', billable: true,  hourlyRate: 95,  budgetHours: 80 },
  { id: 'p_meridian',   name: 'Meridian — CFO reporting',        client: 'Meridian Industries', colour: '#6366f1', billable: true,  hourlyRate: 110, budgetHours: 40 },
  { id: 'p_atrium',     name: 'Atrium Labs — pilot',             client: 'Atrium Labs',      colour: '#f59e0b', billable: true,  hourlyRate: 85,  budgetHours: 60 },
  { id: 'p_internal',   name: 'Internal — brand refresh',        client: 'Internal',         colour: '#94a3b8', billable: false, hourlyRate: 0,   budgetHours: null },
  { id: 'p_admin',      name: 'Admin — invoicing & ops',          client: 'Internal',         colour: '#a78bfa', billable: false, hourlyRate: 0,   budgetHours: null }
];

export const tasks: Task[] = [
  { id: 't_meet',    projectId: 'p_northline', name: 'Client meetings' },
  { id: 't_dev',     projectId: 'p_northline', name: 'Implementation' },
  { id: 't_review',  projectId: 'p_meridian',  name: 'Review sessions' },
  { id: 't_writing', projectId: 'p_meridian',  name: 'Docs & writing' },
  { id: 't_design',  projectId: 'p_atrium',    name: 'UI design' },
  { id: 't_qa',      projectId: 'p_atrium',    name: 'QA & polish' }
];

/**
 * Deterministic entries — six weekdays of the current week, with realistic gaps.
 * Uses fixed anchor dates so the demo doesn't shift under review.
 */
const day = (offset: number) => {
  // Anchor to Monday 2026-06-29 for a stable "this week"
  const d = new Date('2026-06-29T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};

const entry = (
  id: string, userId: string, projectId: string, taskId: string | null,
  date: string, startH: number, hours: number, note: string
): Entry => {
  const start = `${date}T${String(startH).padStart(2, '0')}:00:00Z`;
  const endH = startH + hours;
  const endMin = Math.round((hours % 1) * 60);
  const end = `${date}T${String(Math.floor(endH)).padStart(2, '0')}:${String(endMin).padStart(2, '0')}:00Z`;
  return { id, userId, projectId, taskId, note, startedAt: start, endedAt: end, seconds: Math.round(hours * 3600) };
};

export const seedEntries: Entry[] = [
  entry('e_1', 'u_me', 'p_northline', 't_dev',   day(0), 9,  2.5, 'API contract review'),
  entry('e_2', 'u_me', 'p_meridian',  't_writing', day(0), 12, 1.5, 'Draft executive summary'),
  entry('e_3', 'u_me', 'p_atrium',    't_design', day(0), 14, 3,   'Onboarding flow revisions'),

  entry('e_4', 'u_me', 'p_meridian',  't_review', day(1), 10, 2,   'CFO review call'),
  entry('e_5', 'u_me', 'p_northline', 't_meet',   day(1), 13, 1,   'Standup + planning'),
  entry('e_6', 'u_me', 'p_northline', 't_dev',    day(1), 14, 3.5, 'Anomaly detection wiring'),

  entry('e_7', 'u_me', 'p_atrium',    't_design', day(2), 9,  4,   'Component library pass'),
  entry('e_8', 'u_me', 'p_internal',   null,      day(2), 15, 1,   'Site copy edits'),

  entry('e_9', 'u_me', 'p_northline', 't_dev',    day(3), 9,  2,   'Chart tooling'),
  entry('e_10','u_me', 'p_meridian',  't_writing', day(3), 11, 3,   'Q3 roadmap draft'),
  entry('e_11','u_me', 'p_admin',     null,       day(3), 16, 0.5, 'June invoicing'),

  entry('e_12','u_me', 'p_atrium',    't_qa',     day(4), 9,  3,   'Cross-browser QA'),
  entry('e_13','u_me', 'p_northline', 't_meet',   day(4), 13, 1,   'Weekly demo'),

  // Team members' entries — surface in team reports
  entry('e_20','u_priya', 'p_meridian',  't_writing', day(0), 9, 4,   'CFO deck rewrite'),
  entry('e_21','u_priya', 'p_atrium',    't_design',  day(1), 10, 5,  'Landing mock v3'),
  entry('e_22','u_diego', 'p_northline', 't_dev',     day(2), 9, 6,   'DB migrations'),
  entry('e_23','u_diego', 'p_northline', 't_dev',     day(3), 9, 5.5, 'Deploy pipeline')
];
