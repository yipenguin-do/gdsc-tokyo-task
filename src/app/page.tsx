'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import TaskTable from '@/components/TaskTable';
import TaskModal from '@/components/TaskModal';
import { Task } from '@/types/task';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('taskmaster-pro-data');
    if (saved) {
      try {
        const parsedTasks = JSON.parse(saved);
        setTasks(parsedTasks);
      } catch (e) {
        console.error('Failed to parse tasks', e);
        setTasks([]);
      }
    } else {
      setTasks([]);
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('taskmaster-pro-data', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>, id?: string) => {
    if (id) {
      // Edit
      setTasks(prev => prev.map(t => t.id === id ? { ...t, ...taskData } : t));
    } else {
      // Add
      const newTask: Task = {
        ...taskData,
        id: crypto.randomUUID(),
        completed: taskData.status === 'Completed',
        createdAt: Date.now(),
      };
      setTasks(prev => [newTask, ...prev]);
    }
  };

  const handleDeleteTask = (id: string) => {
    setDeletingTaskId(id);
  };

  const confirmDelete = () => {
    if (deletingTaskId) {
      setTasks(prev => prev.filter(t => t.id !== deletingTaskId));
      setDeletingTaskId(null);
    }
  };

  const openNewTaskModal = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Fuzzy Search Algorithm based on point system (Stricter Version)
  const getFilteredTasks = () => {
    if (!searchQuery.trim()) return tasks;

    const query = searchQuery.toLowerCase().trim();
    const queryChars = query.replace(/\s+/g, '').split('');
    // Stricter threshold: require matching 100% of characters (or exact substring)
    const threshold = queryChars.length * 2; 

    const scoredTasks = tasks.map(task => {
      let score = 0;
      const taskString = `${task.text} ${task.subtitle || ''} ${task.assignee.name} ${task.status}`.toLowerCase();
      
      // Bonus points for exact substring match (very high priority)
      if (taskString.includes(query)) {
        score += 100;
      } else {
        // Point system for partial/character matching
        // Only give points if characters match in sequence somewhat
        let lastIndex = -1;
        for (const char of queryChars) {
          const index = taskString.indexOf(char, lastIndex + 1);
          if (index !== -1) {
            score += 2; // Found character
            if (lastIndex !== -1 && index === lastIndex + 1) {
              score += 1; // Consecutive characters
            }
            lastIndex = index;
          } else {
            // Missing character, penalize heavily
            score -= 5;
          }
        }
      }
      
      return { task, score };
    });

    return scoredTasks
      .filter(item => item.score >= threshold)
      .sort((a, b) => b.score - a.score)
      .map(item => item.task);
  };

  const filteredTasks = getFilteredTasks();

  if (!isLoaded) return null;

  return (
    <div className="flex w-full min-h-screen bg-[#f1f5f9]">
      <Sidebar onNewTask={openNewTaskModal} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        
        <main className="p-8 flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Task Directory</h2>
              <p className="text-sm text-slate-500 mt-1">Manage and track your active enterprise projects.</p>
            </div>

            <TaskTable 
              tasks={filteredTasks} 
              onEdit={openEditTaskModal} 
              onDelete={handleDeleteTask} 
            />

          </div>
        </main>
      </div>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveTask} 
        initialData={editingTask} 
      />

      {/* Custom Delete Confirmation Modal */}
      {deletingTaskId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-6 text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Delete Task</h3>
            <p className="text-sm text-slate-500 mb-6">Are you sure you want to delete this task? This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button 
                onClick={() => setDeletingTaskId(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors shadow-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
