import { useState } from 'react';
import { Task } from '@/types/task';
import { PriorityBadge, StatusIndicator } from './StatusBadge';
import { PencilIcon, TrashIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface TaskTableProps {
  tasks: Task[];
  onEdit?: (task: Task) => void;
  onDelete?: (id: string) => void;
}

export default function TaskTable({ tasks, onEdit, onDelete }: TaskTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.max(1, Math.ceil(tasks.length / itemsPerPage));
  // Ensure current page is valid when tasks are deleted
  if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

  const currentTasks = tasks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(p => p - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(p => p + 1);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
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
            {currentTasks.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-500">
                  No tasks found.
                </td>
              </tr>
            ) : (
              currentTasks.map((task) => (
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
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit?.(task)}
                        className="p-2 text-slate-400 hover:text-[#1e3a8a] hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Task"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => onDelete?.(task.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Task"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="py-4 px-6 border-t border-slate-200 flex flex-wrap items-center justify-between bg-slate-50/50 mt-auto">
        <span className="text-sm text-slate-500 font-medium">
          Showing {tasks.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, tasks.length)} of {tasks.length} tasks
        </span>

        {totalPages > 1 && (
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:border-slate-300 hover:text-slate-600 transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium transition-colors ${isCurrent
                      ? 'bg-[#1e3a8a] text-white shadow-sm'
                      : 'border border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300'
                    }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:border-slate-300 hover:text-slate-600 transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
