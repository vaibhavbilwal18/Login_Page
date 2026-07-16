import type { NotificationItem } from '../../types/dashboard';
import { Bell, CheckCircle2, Mail, FileText } from 'lucide-react';

const icons = {
  shield: Bell,
  'edit-3': FileText,
  'check-circle': CheckCircle2,
  mail: Mail,
} as const;

interface NotificationPanelProps {
  notifications: NotificationItem[];
}

export function NotificationPanel({ notifications }: NotificationPanelProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Notifications</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">Team updates</p>
        </div>
      </div>
      <div className="space-y-4">
        {notifications.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons] ?? Bell;
          return (
            <div key={item.id} className="flex items-start gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <div className="grid h-11 w-11 place-items-center rounded-3xl bg-slate-900 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <span className="text-xs uppercase tracking-[0.24em] text-slate-500">{item.time}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
