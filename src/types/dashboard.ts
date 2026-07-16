export interface StatCardData {
  title: string;
  value: string;
  rate: string;
  description: string;
  icon: string;
  trend: 'up' | 'down';
  color: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export interface UserGrowthDataPoint {
  month: string;
  users: number;
}

export type ActivityStatus = 'Completed' | 'Pending' | 'Cancelled';

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  status: ActivityStatus;
  date: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  progress: number;
  members: { name: string; initials: string }[];
  status: 'On Track' | 'At Risk' | 'Delayed';
  dueDate: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: string;
}
