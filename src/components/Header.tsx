import { MagnifyingGlassIcon, BellIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  onCreateProjectClick?: () => void;
  onNewTaskClick?: () => void;
}

export default function Header({ onCreateProjectClick, onNewTaskClick }: HeaderProps) {
  return (
    <header className="h-20 bg-transparent px-8 flex items-center justify-between sticky top-0 z-10 pt-4">
      <div className="flex-1 max-w-2xl relative">
        <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search tasks, projects, or team members..." 
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20 focus:border-[#1e3a8a] transition-all shadow-sm"
        />
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button 
          onClick={onNewTaskClick}
          className="px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-medium rounded-lg hover:bg-blue-900 transition-colors shadow-sm"
        >
          + New Task
        </button>
        <button 
          onClick={onCreateProjectClick}
          className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
        >
          Create Project
        </button>
        
        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors relative ml-2">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-9 w-9 rounded-full bg-slate-200 overflow-hidden ml-2 border border-slate-200 cursor-pointer shadow-sm">
          {/* Avatar placeholder */}
          <div className="w-full h-full bg-slate-800 flex items-center justify-center text-white font-semibold text-xs">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
