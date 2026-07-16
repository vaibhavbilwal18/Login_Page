import type { StatCardData } from '../../types/dashboard';
import { ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  stat: StatCardData;
}

const statusStyles = {
  up: 'bg-emerald-50 text-emerald-700',
  down: 'bg-rose-50 text-rose-700',
};

export function StatCard({ stat }: StatCardProps) {
  const trendClass = stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">{stat.title}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stat.value}</p>
        </div>
        <div className={`rounded-2xl px-3 py-2 text-xs font-semibold ${statusStyles[stat.trend]}`}>
          {stat.rate}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <ArrowUpRight className={`h-4 w-4 ${trendClass}`} />
        <span>{stat.description}</span>
      </div>
    </div>
  );
}
