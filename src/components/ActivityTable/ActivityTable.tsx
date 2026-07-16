import type { ActivityItem } from '../../types/dashboard';

interface ActivityTableProps {
  activities: ActivityItem[];
}

export function ActivityTable({ activities }: ActivityTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
        <h2 className="text-sm font-semibold text-slate-900">Recent activity</h2>
        <p className="mt-1 text-sm text-slate-500">Track the latest team actions and updates.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4 text-left font-medium uppercase tracking-[0.18em]">Activity</th>
              <th className="px-6 py-4 text-left font-medium uppercase tracking-[0.18em]">Project</th>
              <th className="px-6 py-4 text-left font-medium uppercase tracking-[0.18em]">Date</th>
              <th className="px-6 py-4 text-left font-medium uppercase tracking-[0.18em]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {activities.map((activity) => (
              <tr key={activity.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{activity.user}</div>
                  <div className="mt-1 text-sm text-slate-500">{activity.action}</div>
                </td>
                <td className="px-6 py-4 text-slate-600">{activity.status}</td>
                <td className="px-6 py-4 text-slate-600">{activity.date}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {activity.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
