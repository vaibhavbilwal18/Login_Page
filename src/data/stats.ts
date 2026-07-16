import type { StatCardData } from '../types/dashboard';

export const statCards: StatCardData[] = [
  {
    title: 'Total Users',
    value: '18.4K',
    rate: '+12.7%',
    description: 'Compared to last month',
    icon: 'users',
    trend: 'up',
    color: 'bg-sky-100 text-sky-700',
  },
  {
    title: 'Revenue',
    value: '$124.8K',
    rate: '+8.3%',
    description: 'Monthly revenue growth',
    icon: 'dollar-sign',
    trend: 'up',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Active Projects',
    value: '42',
    rate: '+4.6%',
    description: 'Projects in progress',
    icon: 'layers',
    trend: 'up',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    title: 'Pending Tasks',
    value: '128',
    rate: '-6.1%',
    description: 'Tasks due this week',
    icon: 'clock',
    trend: 'down',
    color: 'bg-amber-100 text-amber-700',
  },
];
