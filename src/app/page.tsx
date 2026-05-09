import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import TaskTable from '@/components/TaskTable';
import { Task } from '@/types/task';

// Mock data matching the image
const mockTasks: Task[] = [
  {
    id: '1',
    text: 'Finalize Security Audit',
    subtitle: 'Q3 Infrastructure Review',
    assignee: { name: 'Sarah Chen', avatar: '', role: 'Security Lead' },
    dueDate: 'Oct 12, 2023',
    priority: 'High',
    status: 'In Progress',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '2',
    text: 'Cloud Migration Strategy',
    subtitle: 'Internal Tools Upgrade',
    assignee: { name: 'Marcus Theme', avatar: '', role: 'DevOps Engineer' },
    dueDate: 'Oct 24, 2023',
    priority: 'Normal',
    status: 'Planned',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '3',
    text: 'API Documentation Revamp',
    subtitle: 'Developer Portal',
    assignee: { name: 'Elena Rodriguez', avatar: '', role: 'Tech Writer' },
    dueDate: 'Nov 02, 2023',
    priority: 'Low',
    status: 'Reviewing',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '4',
    text: 'New Hire Onboarding',
    subtitle: 'HR Operations',
    assignee: { name: 'James Smith', avatar: '', role: 'HR Manager' },
    dueDate: 'Nov 05, 2023',
    priority: 'Normal',
    status: 'Completed',
    completed: true,
    createdAt: Date.now(),
  },
];

export default function Home() {
  return (
    <div className="flex w-full min-h-screen bg-[#f1f5f9]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="p-8 flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Task Directory</h2>
              <p className="text-sm text-slate-500 mt-1">Manage and track your active enterprise projects.</p>
            </div>

            <TaskTable tasks={mockTasks} />

            {/* Bottom Widgets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Productivity Snapshot */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4">Productivity Snapshot</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-500 font-medium">Project Completion</span>
                  <span className="text-sm font-bold text-[#1e3a8a]">44%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
                  <div className="bg-[#1e3a8a] h-2 rounded-full" style={{ width: '44%' }}></div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  You have 8 tasks due in the next 48 hours. Focus on High Priority items.
                </p>
              </div>

              {/* Active Sprint */}
              <div className="bg-[#1e3a8a] p-6 rounded-2xl shadow-sm text-white relative overflow-hidden flex flex-col justify-between">
                {/* Decorative shapes */}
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
    </div>
  );
}
