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

const navItems = [
  { name: 'Dashboard', href: '#', icon: Squares2X2Icon },
  { name: 'Tasks', href: '#', icon: CheckCircleIcon, active: true },
  { name: 'Projects', href: '#', icon: FolderIcon },
  { name: 'Calendar', href: '#', icon: CalendarIcon },
  { name: 'Team', href: '#', icon: UsersIcon },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-slate-800">
          TaskMaster <span className="text-[#1e3a8a]">Pro</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-medium">Enterprise Edition</p>
      </div>

      <div className="px-6 mb-8">
        <button className="w-full bg-[#1e3a8a] text-white rounded-xl py-3 flex items-center justify-center gap-2 font-medium hover:bg-blue-900 transition-colors shadow-sm">
          <PlusIcon className="w-5 h-5" strokeWidth={2.5} />
          New Task
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                item.active 
                  ? 'bg-[#1e3a8a] text-white shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-1">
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
