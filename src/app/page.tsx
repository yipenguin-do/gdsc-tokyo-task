'use client';

import { useState, useEffect } from 'react';
import { Task, FilterType } from '@/types/task';
import TaskInput from '@/components/TaskInput';
import TaskList from '@/components/TaskList';
import FilterBar from '@/components/FilterBar';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('All');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('task-manager-data');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('task-manager-data', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleEditTask = (id: string, newText: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  if (!isLoaded) return null;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto py-12 px-6 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Task Manager
        </h1>
        <p className="text-zinc-400 text-lg">Manage your tasks beautifully.</p>
      </header>

      <div className="flex flex-col gap-6">
        <TaskInput onAdd={handleAddTask} />
        
        {tasks.length > 0 && (
          <FilterBar 
            currentFilter={filter} 
            onFilterChange={setFilter} 
            taskCounts={taskCounts} 
          />
        )}
        
        <div className="bg-white/5 border border-white/10 rounded-3xl p-4 md:p-6 backdrop-blur-xl shadow-2xl">
          <TaskList 
            tasks={filteredTasks} 
            onToggle={handleToggleTask} 
            onDelete={handleDeleteTask} 
            onEdit={handleEditTask} 
          />
        </div>
      </div>
    </main>
  );
}
