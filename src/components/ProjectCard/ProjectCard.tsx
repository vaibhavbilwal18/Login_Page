import type { ProjectItem } from '../../types/dashboard';

interface ProjectCardProps {
  project: ProjectItem;
}

function statusColor(status: string) {
  switch (status) {
    case 'On Track':
      return 'bg-emerald-100 text-emerald-700';
    case 'At Risk':
      return 'bg-amber-100 text-amber-700';
    case 'Delayed':
      return 'bg-rose-100 text-rose-700';
    default:
      return 'bg-slate-100 text-slate-700';
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">{project.name}</p>
          <p className="mt-2 text-sm text-slate-500">Due {project.dueDate}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(project.status)}`}>
          {project.status}
        </span>
      </div>
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>{project.progress}% complete</span>
          <span>{project.members.length} members</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-slate-900" style={{ width: `${project.progress}%` }} />
        </div>
      </div>
      <div className="mt-5 flex -space-x-2">
        {project.members.map((member) => (
          <div key={member.name} className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900 text-xs font-semibold text-white shadow-sm">
            {member.initials}
          </div>
        ))}
      </div>
    </div>
  );
}
