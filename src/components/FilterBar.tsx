import { FilterType } from '@/types/task';

interface FilterBarProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

export default function FilterBar({ currentFilter, onFilterChange, taskCounts }: FilterBarProps) {
  const filters: { type: FilterType; label: string; count: number }[] = [
    { type: 'All', label: 'All Tasks', count: taskCounts.all },
    { type: 'Active', label: 'Active', count: taskCounts.active },
    { type: 'Completed', label: 'Completed', count: taskCounts.completed },
  ];

  return (
    <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
      {filters.map((filter) => (
        <button
          key={filter.type}
          onClick={() => onFilterChange(filter.type)}
          className={`relative flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            currentFilter === filter.type
              ? 'text-white bg-white/10 shadow-sm'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          {filter.label}
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            currentFilter === filter.type ? 'bg-blue-500/20 text-blue-300' : 'bg-white/10 text-zinc-400'
          }`}>
            {filter.count}
          </span>
        </button>
      ))}
    </div>
  );
}
