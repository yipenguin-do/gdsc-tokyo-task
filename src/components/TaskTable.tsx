import { Task } from '@/types/task';
import { PriorityBadge, StatusIndicator } from './StatusBadge';
import { EllipsisVerticalIcon } from '@heroicons/react/24/outline';

interface TaskTableProps {
  tasks: Task[];
}

export default function TaskTable({ tasks }: TaskTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/50">
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Task Name</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assignee</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
              <td className="py-4 px-6">
                <div>
                  <div className="font-medium text-slate-900">{task.text}</div>
                  {task.subtitle && <div className="text-xs text-slate-500 mt-0.5">{task.subtitle}</div>}
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 overflow-hidden shrink-0">
                    {task.assignee.avatar ? (
                      <img src={task.assignee.avatar} alt={task.assignee.name} className="w-full h-full object-cover" />
                    ) : (
                      task.assignee.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{task.assignee.name}</div>
                    {task.assignee.role && <div className="text-xs text-slate-500">{task.assignee.role}</div>}
                  </div>
                </div>
              </td>
              <td className="py-4 px-6 text-sm text-slate-600 font-medium">
                {task.dueDate}
              </td>
              <td className="py-4 px-6">
                <PriorityBadge priority={task.priority} />
              </td>
              <td className="py-4 px-6">
                <StatusIndicator status={task.status} />
              </td>
              <td className="py-4 px-6 text-right">
                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                  <EllipsisVerticalIcon className="w-5 h-5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination Footer Mock */}
      <div className="py-4 px-6 border-t border-slate-200 flex items-center justify-between bg-slate-50/50">
        <span className="text-sm text-slate-500 font-medium">Showing 4 of 24 tasks</span>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:border-slate-300 transition-colors">&lt;</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1e3a8a] text-white font-medium shadow-sm">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300 transition-colors font-medium">2</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300 transition-colors font-medium">3</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:border-slate-300 transition-colors">&gt;</button>
        </div>
      </div>
    </div>
  );
}
