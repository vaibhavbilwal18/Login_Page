import type { ActivityItem } from '../types/dashboard';

export const activityData: ActivityItem[] = [
  {
    id: 'act-1',
    user: 'Alicia Roberts',
    action: 'Approved new vendor request',
    status: 'Completed',
    date: '2026-07-07',
  },
  {
    id: 'act-2',
    user: 'Marcus Lee',
    action: 'Submitted monthly report',
    status: 'Pending',
    date: '2026-07-06',
  },
  {
    id: 'act-3',
    user: 'Priya Patel',
    action: 'Completed UI review',
    status: 'Completed',
    date: '2026-07-06',
  },
  {
    id: 'act-4',
    user: 'Elena Collins',
    action: 'Rescheduled team meeting',
    status: 'Cancelled',
    date: '2026-07-05',
  },
  {
    id: 'act-5',
    user: 'Noah Kim',
    action: 'Deployed backend service',
    status: 'Completed',
    date: '2026-07-05',
  },
];
