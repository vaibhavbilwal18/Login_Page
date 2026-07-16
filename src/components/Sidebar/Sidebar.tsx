import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Briefcase,
  CheckSquare,
  Grid,
  Layers,
  LogOut,
  PieChart,
  Settings,
  Users,
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', icon: Grid, path: '/dashboard' },
  { label: 'Users', icon: Users, path: '/users' },
  { label: 'Projects', icon: Layers, path: '/projects' },
  { label: 'Tasks', icon: CheckSquare, path: '/tasks' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Analytics', icon: PieChart, path: '/analytics' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const sidebarClass = useMemo(
    () =>
      `fixed inset-y-0 left-0 z-40 w-72 transform bg-slate-950/95 border-r border-slate-800/80 p-5 transition duration-300 ease-in-out backdrop-blur-lg text-white shadow-xl ${
        open ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 ${collapsed ? 'w-20' : 'w-72'} lg:shadow-none lg:border-r lg:border-slate-800/80`,
    [open, collapsed]
  );

  return (
    <aside className={sidebarClass}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-800 text-slate-200 shadow-sm">
            <Briefcase className="h-5 w-5" />
          </div>
          {!collapsed ? (
            <div>
              <p className="text-lg font-semibold">AdminHQ</p>
              <p className="text-xs text-slate-400">Modern dashboard</p>
            </div>
          ) : null}
        </div>
        <button
          type="button"
          className="rounded-xl bg-slate-800 p-2 text-slate-300 transition hover:bg-slate-700 lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-8 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition hover:bg-slate-800 ${
                active ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-300'
              }`}
            >
              <Icon className="h-5 w-5" />
              {!collapsed ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900/80 p-4 text-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-sm">Compact mode</span>
          <button
            type="button"
            className="rounded-xl bg-slate-800 p-2 text-slate-300 transition hover:bg-slate-700"
            onClick={() => setCollapsed((value) => !value)}
            aria-label="Toggle sidebar collapse"
          >
            <Activity className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
