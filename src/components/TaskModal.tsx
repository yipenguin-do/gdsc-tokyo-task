import { useState, useEffect } from 'react';
import { Task, Priority, Status } from '@/types/task';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>, id?: string) => void;
  initialData?: Task;
}

export default function TaskModal({ isOpen, onClose, onSave, initialData }: TaskModalProps) {
  const [text, setText] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [assigneeName, setAssigneeName] = useState('');
  const [assigneeRole, setAssigneeRole] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('Normal');
  const [status, setStatus] = useState<Status>('Planned');

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setText(initialData.text);
        setSubtitle(initialData.subtitle || '');
        setAssigneeName(initialData.assignee.name);
        setAssigneeRole(initialData.assignee.role || '');
        setDueDate(initialData.dueDate);
        setPriority(initialData.priority);
        setStatus(initialData.status);
      } else {
        setText('');
        setSubtitle('');
        setAssigneeName('');
        setAssigneeRole('');
        setDueDate('');
        setPriority('Normal');
        setStatus('Planned');
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !assigneeName.trim() || !dueDate.trim()) return;

    onSave({
      text,
      subtitle,
      assignee: { name: assigneeName, role: assigneeRole, avatar: '' },
      dueDate,
      priority,
      status
    }, initialData?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">
            {initialData ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Task Name *</label>
            <input required type="text" value={text} onChange={e => setText(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all" placeholder="e.g., Database Schema Update" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Subtitle</label>
            <input type="text" value={subtitle} onChange={e => setSubtitle(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all" placeholder="Optional description..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Assignee Name *</label>
              <input required type="text" value={assigneeName} onChange={e => setAssigneeName(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all" placeholder="e.g., Sarah Chen" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Assignee Role</label>
              <input type="text" value={assigneeRole} onChange={e => setAssigneeRole(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all" placeholder="e.g., Developer" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Due Date *</label>
              <input required type="text" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all" placeholder="e.g., Nov 12, 2023" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value as Priority)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all bg-white">
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value as Status)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] outline-none transition-all bg-white">
              <option value="Planned">Planned</option>
              <option value="In Progress">In Progress</option>
              <option value="Reviewing">Reviewing</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-[#1e3a8a] rounded-lg hover:bg-blue-900 transition-colors shadow-sm">
              {initialData ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
