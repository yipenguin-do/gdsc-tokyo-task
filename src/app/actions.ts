'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { Task, Status, Priority } from '@/types/task';

// --- Project Actions ---

export async function getProjects() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return projects.map(p => ({
    id: p.id,
    name: p.name,
    description: p.description || undefined,
    createdAt: p.createdAt.getTime(),
  }));
}

export async function createProject(name: string, description?: string) {
  await prisma.project.create({
    data: { name, description },
  });
  revalidatePath('/');
}

// --- Task Actions ---

// DB Task to Frontend Task mapper
function mapTask(dbTask: any): Task {
  return {
    id: dbTask.id,
    text: dbTask.text,
    subtitle: dbTask.subtitle || undefined,
    assignee: {
      name: dbTask.assigneeName,
      avatar: dbTask.assigneeAvatar,
      role: dbTask.assigneeRole || undefined,
    },
    dueDate: dbTask.dueDate,
    priority: dbTask.priority as Priority,
    status: dbTask.status as Status,
    completed: dbTask.completed,
    createdAt: dbTask.createdAt.getTime(),
    projectId: dbTask.projectId || undefined,
  };
}

export async function getTasks(projectId?: string) {
  const tasks = await prisma.task.findMany({
    where: projectId ? { projectId } : undefined,
    orderBy: { createdAt: 'desc' },
  });
  return tasks.map(mapTask);
}

export async function addTask(
  taskData: Omit<Task, 'id' | 'createdAt' | 'completed' | 'projectId'>,
  projectId?: string
) {
  await prisma.task.create({
    data: {
      text: taskData.text,
      subtitle: taskData.subtitle,
      assigneeName: taskData.assignee.name,
      assigneeAvatar: taskData.assignee.avatar || '',
      assigneeRole: taskData.assignee.role,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      status: taskData.status,
      completed: taskData.status === 'Completed',
      projectId: projectId || null,
    },
  });
  revalidatePath('/');
}

export async function editTask(
  id: string,
  taskData: Omit<Task, 'id' | 'createdAt' | 'completed' | 'projectId'>
) {
  await prisma.task.update({
    where: { id },
    data: {
      text: taskData.text,
      subtitle: taskData.subtitle,
      assigneeName: taskData.assignee.name,
      assigneeAvatar: taskData.assignee.avatar || '',
      assigneeRole: taskData.assignee.role,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      status: taskData.status,
      completed: taskData.status === 'Completed',
    },
  });
  revalidatePath('/');
}

export async function updateTaskStatus(id: string, newStatus: Status) {
  await prisma.task.update({
    where: { id },
    data: { 
      status: newStatus,
      completed: newStatus === 'Completed'
    },
  });
  revalidatePath('/');
}

export async function toggleTaskCompletion(id: string) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return;

  const isCompleted = !task.completed;
  await prisma.task.update({
    where: { id },
    data: {
      completed: isCompleted,
      status: isCompleted ? 'Completed' : 'Planned',
    },
  });
  revalidatePath('/');
}

export async function deleteTask(id: string) {
  await prisma.task.delete({
    where: { id },
  });
  revalidatePath('/');
}
