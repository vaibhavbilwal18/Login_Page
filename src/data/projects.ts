import type { ProjectItem } from '../types/dashboard';

export const projectData: ProjectItem[] = [
  {
    id: 'proj-1',
    name: 'Atlas redesign',
    progress: 82,
    members: [
      { name: 'Lina', initials: 'LI' },
      { name: 'Joel', initials: 'JO' },
      { name: 'Mira', initials: 'MI' },
    ],
    status: 'On Track',
    dueDate: 'Aug 12, 2026',
  },
  {
    id: 'proj-2',
    name: 'Sales dashboard',
    progress: 64,
    members: [
      { name: 'Tara', initials: 'TA' },
      { name: 'Vik', initials: 'VI' },
      { name: 'Noah', initials: 'NO' },
    ],
    status: 'At Risk',
    dueDate: 'Aug 22, 2026',
  },
  {
    id: 'proj-3',
    name: 'App migration',
    progress: 38,
    members: [
      { name: 'Liam', initials: 'LI' },
      { name: 'Jade', initials: 'JA' },
    ],
    status: 'Delayed',
    dueDate: 'Sep 03, 2026',
  },
];
