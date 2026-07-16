import { NotificationPanel } from '../components/NotificationPanel/NotificationPanel';
import { ProjectCard } from '../components/ProjectCard/ProjectCard';
import { ActivityTable } from '../components/ActivityTable/ActivityTable';
import { RevenueChart } from '../components/RevenueChart/RevenueChart';
import { StatCard } from '../components/StatCard/StatCard';
import { projectData } from '../data/projects';
import { notifications } from '../data/notifications';
import { statCards } from '../data/stats';
import { revenueData } from '../data/revenue';
import { activityData } from '../data/activities';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Dashboard overview</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Welcome back, Jamie</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">Here are the latest insights from your product team. Monitor revenue, team activity, and open projects.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:auto-cols-max lg:grid-flow-col">
            <button className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-900">
              Create report
            </button>
            <button className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              Share stats
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[repeat(4,minmax(0,1fr))]">
        {statCards.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <RevenueChart data={revenueData} />
        <NotificationPanel notifications={notifications} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <ActivityTable activities={activityData} />
          <div className="grid gap-4 sm:grid-cols-2">
            {projectData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
        <aside className="hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 xl:block">
          <h2 className="text-lg font-semibold text-slate-900">Team performance</h2>
          <p className="mt-2 text-sm text-slate-500">Weekly summary and forecast from product, sales, and engineering.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-800">Conversion rate</p>
              <p className="mt-2 text-4xl font-semibold text-slate-950">8.2%</p>
              <p className="mt-2 text-sm text-slate-500">Improved from last week by 1.6%.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-800">New leads</p>
              <p className="mt-2 text-4xl font-semibold text-slate-950">1.2k</p>
              <p className="mt-2 text-sm text-slate-500">Strong growth across campaigns.</p>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
