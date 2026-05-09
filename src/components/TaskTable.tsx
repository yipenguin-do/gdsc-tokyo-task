import { Task, Status } from '@/types/task';
import { PriorityBadge, StatusIndicator } from './StatusBadge';
import { EllipsisVerticalIcon, TrashIcon } from '@heroicons/react/24/outline';

interface TaskTableProps {
  tasks: Task[];
  onStatusChange?: (id: string, newStatus: Status) => void;
  onDelete?: (id: string) => void;
  onToggleCompleted?: (id: string) => void;
}

export default function TaskTable({ tasks, onStatusChange, onDelete, onToggleCompleted }: TaskTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/50">
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-10"></th>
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
            <tr key={task.id} className={`hover:bg-slate-50 transition-colors group ${task.completed ? 'opacity-60 bg-slate-50/50' : ''}`}>
              <td className="py-4 pl-6 pr-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleCompleted?.(task.id)}
                  className="w-4 h-4 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#1e3a8a] cursor-pointer"
                />
              </td>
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
              <td className="py-4 px-6 relative">
                <div className="flex items-center gap-2 group/status relative">
                  <StatusIndicator status={task.status} />
                  <select
                    value={task.status}
                    onChange={(e) => onStatusChange?.(task.id, e.target.value as Status)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  >
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Reviewing">Reviewing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </td>
              <td className="py-4 px-6 text-right">
                <div className="flex justify-end gap-2">
                  <button 
                    onClick={() => onDelete?.(task.id)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Delete task"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <EllipsisVerticalIcon className="w-5 h-5" />
                  </button>
                </div>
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
