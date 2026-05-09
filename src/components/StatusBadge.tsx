import { Priority, Status } from '@/types/task';

export function PriorityBadge({ priority }: { priority: Priority }) {
  const styles = {
    High: 'bg-red-50 text-red-600 border-red-100',
    Normal: 'bg-slate-100 text-slate-600 border-slate-200',
    Low: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${styles[priority]}`}>
      {priority}
    </span>
  );
}

export function StatusIndicator({ status }: { status: Status }) {
  const bgStyles = {
    'In Progress': 'bg-orange-500',
    'Planned': 'bg-slate-400',
    'Reviewing': 'bg-blue-500',
    'Completed': 'bg-emerald-500',
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${bgStyles[status]}`}></span>
      <span className="text-sm font-medium text-slate-700">{status}</span>
    </div>
  );
}
