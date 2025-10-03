
import React from 'react';
import type { Task } from '../types';

interface ProgressChartProps {
  tasks: Task[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ tasks }) => {
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="font-bold text-slate-100 text-xl mb-4">Progress Tracker</h3>
      <div className="flex items-center justify-center gap-6">
        <div className="relative">
          <svg className="transform -rotate-90" width="120" height="120" viewBox="0 0 120 120">
            <circle
              className="text-slate-700"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="60"
              cy="60"
            />
            <circle
              className="text-sky-400"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="60"
              cy="60"
              style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-slate-100">{percentage}%</span>
          </div>
        </div>
        <div className="text-sm text-slate-400">
          <p>Completed: <strong className="text-slate-200">{completedTasks}</strong></p>
          <p>Pending: <strong className="text-slate-200">{totalTasks - completedTasks}</strong></p>
          <p>Total: <strong className="text-slate-200">{totalTasks}</strong></p>
        </div>
      </div>
    </div>
  );
};
