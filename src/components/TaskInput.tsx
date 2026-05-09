import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/solid';

interface TaskInputProps {
  onAdd: (text: string) => void;
}

export default function TaskInput({ onAdd }: TaskInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center w-full group">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-white placeholder-zinc-500 backdrop-blur-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 group-hover:border-white/20"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="absolute right-2 p-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.2)] disabled:shadow-none"
      >
        <PlusIcon className="w-6 h-6" />
      </button>
    </form>
  );
}
