
import React from 'react';
import { TaskList } from './TaskList';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import type { Task } from '../types';

interface DailyBriefProps {
  greeting: string;
  tasks: Task[];
  onExpand: () => void;
  onToggleTask: (id: string) => void;
  onUpdateTask: (id: string, newText: string) => void;
  onAddMarkdownWidget: (title: string, content?: string) => void;
  onArchiveTask: (id: string) => void;
}

export const DailyBrief: React.FC<DailyBriefProps> = ({ greeting, tasks, onExpand, onToggleTask, onUpdateTask, onAddMarkdownWidget, onArchiveTask }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center w-full max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-4">{greeting}</h1>
        <p className="text-lg text-slate-400 mb-12">Here is your AI-curated focus for today.</p>
        <TaskList 
          tasks={tasks} 
          onToggleTask={onToggleTask} 
          onUpdateTask={onUpdateTask}
          onAddMarkdownWidget={onAddMarkdownWidget}
          onArchiveTask={onArchiveTask}
        />
      </div>
      <button 
        onClick={onExpand}
        className="mt-20 group flex flex-col items-center text-slate-500 hover:text-sky-400 transition-colors duration-300"
      >
        <span className="text-sm">Show Dashboard</span>
        <ChevronDownIcon className="w-6 h-6 mt-1 animate-bounce group-hover:animate-none" />
      </button>
    </div>
  );
};
