import Link from 'next/link';
import { 
  Squares2X2Icon, 
  CheckCircleIcon, 
  FolderIcon, 
  CalendarIcon, 
  UsersIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { Project } from '@/types/task';

interface SidebarProps {
  projects?: Project[];
  selectedProjectId?: string | null;
  onSelectProject?: (projectId: string | null) => void;
  onNewTaskClick?: () => void;
}

const navItems = [
  { name: 'Dashboard', href: '#', icon: Squares2X2Icon },
  { name: 'Tasks', href: '#', icon: CheckCircleIcon, id: 'tasks' },
  { name: 'Calendar', href: '#', icon: CalendarIcon },
  { name: 'Team', href: '#', icon: UsersIcon },
];

export default function Sidebar({ projects = [], selectedProjectId, onSelectProject, onNewTaskClick }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-slate-800">
          TaskMaster <span className="text-[#1e3a8a]">Pro</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-medium">Enterprise Edition</p>
      </div>

      <div className="px-6 mb-6">
        <button 
          onClick={onNewTaskClick}
          className="w-full bg-[#1e3a8a] text-white rounded-xl py-3 flex items-center justify-center gap-2 font-medium hover:bg-blue-900 transition-colors shadow-sm"
        >
          <PlusIcon className="w-5 h-5" strokeWidth={2.5} />
          New Task
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === 'tasks' && !selectedProjectId;
          return (
            <button 
              key={item.name} 
              onClick={() => item.id === 'tasks' ? onSelectProject?.(null) : undefined}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-[#1e3a8a] text-white shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          );
        })}

        <div className="pt-6 pb-2 px-4">
          <div className="flex items-center gap-3 text-slate-400 font-semibold text-xs uppercase tracking-wider mb-2">
            <FolderIcon className="w-4 h-4" />
            <span>Projects</span>
          </div>
          <div className="space-y-1">
            {projects.map((project) => {
              const isActive = selectedProjectId === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => onSelectProject?.(project.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-[#1e3a8a] font-semibold' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-[#1e3a8a]' : 'bg-slate-300'}`}></span>
                  <span className="text-sm truncate text-left">{project.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-1 mt-auto">
        <Link href="#" className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-slate-900 transition-colors rounded-lg hover:bg-slate-50">
          <Cog6ToothIcon className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 transition-colors rounded-lg">
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
