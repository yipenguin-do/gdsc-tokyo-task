'use client';

import { useState, useMemo, useEffect } from 'react';
import Header from '@/components/Header';
import TaskTable from '@/components/TaskTable';
import CreateProjectModal from '@/components/CreateProjectModal';
import TaskModal from '@/components/TaskModal';
import { Task, Status, Project } from '@/types/task';
import { addTask, updateTaskStatus, toggleTaskCompletion, deleteTask, createProject, editTask } from '@/app/actions';

interface Props {
  initialTasks: Task[];
  initialProjects: Project[];
}

export default function TaskManagerClient({ initialTasks, initialProjects }: Props) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  const handleStatusChange = async (id: string, newStatus: Status) => {
    if (id.startsWith('temp-')) return;
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, status: newStatus, completed: newStatus === 'Completed' } : task
    ));
    await updateTaskStatus(id, newStatus);
  };

  const handleDelete = async (id: string) => {
    if (id.startsWith('temp-')) return;
    setTasks(tasks.filter(task => task.id !== id));
    await deleteTask(id);
  };

  const handleToggleCompleted = async (id: string) => {
    if (id.startsWith('temp-')) return;
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const isCompleted = !task.completed;
        return { 
          ...task, 
          completed: isCompleted,
          status: isCompleted ? 'Completed' : 'Planned'
        };
      }
      return task;
    }));
    await toggleTaskCompletion(id);
  };

  const handleSaveTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>, id?: string) => {
    if (id) {
      setTasks(tasks.map(t => t.id === id ? { ...t, ...taskData, completed: taskData.status === 'Completed' } : t));
      await editTask(id, {
        text: taskData.text,
        subtitle: taskData.subtitle,
        assignee: taskData.assignee,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        status: taskData.status,
      });
    } else {
      const tempTask: Task = {
        ...taskData,
        id: 'temp-' + Date.now().toString(),
        completed: taskData.status === 'Completed',
        createdAt: Date.now(),
        projectId: selectedProjectId || undefined,
      };
      setTasks([tempTask, ...tasks]);
      await addTask({
        text: taskData.text,
        subtitle: taskData.subtitle,
        assignee: taskData.assignee,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        status: taskData.status,
      }, selectedProjectId || undefined);
    }
  };

  const handleCreateProject = async (name: string, description: string) => {
    const tempProject: Project = {
      id: 'temp-' + Date.now().toString(),
      name,
      description,
      createdAt: Date.now(),
    };
    setProjects([tempProject, ...projects]);
    await createProject(name, description);
  };



  const filteredTasks = useMemo(() => {
    if (!selectedProjectId) return tasks;
    return tasks.filter(t => t.projectId === selectedProjectId);
  }, [tasks, selectedProjectId]);

  const completionPercentage = useMemo(() => {
    if (filteredTasks.length === 0) return 0;
    const completedCount = filteredTasks.filter(t => t.completed).length;
    return Math.round((completedCount / filteredTasks.length) * 100);
  }, [filteredTasks]);

  const currentProjectName = selectedProjectId 
    ? projects.find(p => p.id === selectedProjectId)?.name || 'Project Tasks'
    : 'All Tasks';

  return (
    <div className="flex w-full min-h-screen bg-[#f1f5f9]">
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          onCreateProjectClick={() => setIsProjectModalOpen(true)} 
          onNewTaskClick={() => { setEditingTask(undefined); setIsTaskModalOpen(true); }}
        />
        <main className="p-8 flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">{currentProjectName}</h2>
                <p className="text-sm text-slate-500 mt-1">Manage and track your active enterprise projects.</p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-700">Project</label>
                <select 
                  value={selectedProjectId || ''} 
                  onChange={(e) => setSelectedProjectId(e.target.value || null)}
                  className="border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-[#1e3a8a] outline-none bg-white shadow-sm font-medium"
                >
                  <option value="">All Tasks</option>
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <TaskTable 
              tasks={filteredTasks} 
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
              onToggleCompleted={handleToggleCompleted}
            />

            {/* Bottom Widgets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Productivity Snapshot */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4">Productivity Snapshot</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-500 font-medium">Project Completion</span>
                  <span className="text-sm font-bold text-[#1e3a8a]">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
                  <div className="bg-[#1e3a8a] h-2 rounded-full transition-all duration-500" style={{ width: `${completionPercentage}%` }}></div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {tasks.length - tasks.filter(t => t.completed).length} active tasks remaining. Focus on High Priority items.
                </p>
              </div>

              {/* Active Sprint */}
              <div className="bg-[#1e3a8a] p-6 rounded-2xl shadow-sm text-white relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-4 right-4 w-12 h-12 border-4 border-white/10 rounded-full"></div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <h3 className="text-white/80 text-sm font-medium mb-1">Active Sprint</h3>
                  <div className="text-3xl font-bold mb-2">Sprint 12</div>
                  <p className="text-xs text-blue-200 leading-relaxed font-medium">
                    Ending in 3 days. Total story points: 42/90
                  </p>
                </div>
                <button className="w-full mt-4 bg-white text-[#1e3a8a] text-sm font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-sm relative z-10">
                  View Sprint Board
                </button>
              </div>

              {/* Team Performance */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4">Team Performance</h3>
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">SC</div>
                        <span className="text-sm text-slate-700 font-bold">Sarah Chen</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600">85%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-[#1e3a8a] h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">MT</div>
                        <span className="text-sm text-slate-700 font-bold">Marcus Theme</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600">76%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <CreateProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onCreate={handleCreateProject} 
      />
      
      <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)} 
        onSave={handleSaveTask} 
        initialData={editingTask} 
      />
    </div>
  );
}
