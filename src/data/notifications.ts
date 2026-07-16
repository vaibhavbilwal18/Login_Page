import type { NotificationItem } from '../types/dashboard';

export const notifications: NotificationItem[] = [
  {
    id: 'note-1',
    title: 'New sign-in from Chrome',
    description: 'Your account was accessed from San Francisco.',
    time: '2m ago',
    icon: 'shield',
  },
  {
    id: 'note-2',
    title: 'Project brief updated',
    description: 'The UX team updated the wireframes.',
    time: '1h ago',
    icon: 'edit-3',
  },
  {
    id: 'note-3',
    title: 'Server alert resolved',
    description: 'The database issue has been fixed.',
    time: '3h ago',
    icon: 'check-circle',
  },
  {
    id: 'note-4',
    title: 'New support ticket',
    description: 'A customer submitted a new inquiry.',
    time: '5h ago',
    icon: 'mail',
  },
];
