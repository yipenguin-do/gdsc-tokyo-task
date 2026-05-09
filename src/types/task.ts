export type Priority = 'High' | 'Normal' | 'Low';
export type Status = 'In Progress' | 'Planned' | 'Reviewing' | 'Completed';

export interface Assignee {
  name: string;
  avatar: string;
  role?: string;
}

export interface Task {
  id: string;
  text: string;
  subtitle?: string;
  assignee: Assignee;
  dueDate: string;
  priority: Priority;
  status: Status;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'All' | 'Active' | 'Completed';
