import { getTasks, getProjects } from '@/app/actions';
import TaskManagerClient from '@/components/TaskManagerClient';

export default async function Home() {
  const initialTasks = await getTasks();
  const initialProjects = await getProjects();

  return <TaskManagerClient initialTasks={initialTasks} initialProjects={initialProjects} />;
}
