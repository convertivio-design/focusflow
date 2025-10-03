
import React from 'react';
import { TaskItem } from './TaskItem';
import type { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onUpdateTask: (id: string, newText: string) => void;
  onAddMarkdownWidget: (title: string, content?: string) => void;
  onArchiveTask: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = React.memo(({ tasks, onToggleTask, onUpdateTask, onAddMarkdownWidget, onArchiveTask }) => {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggleTask={onToggleTask} 
          onUpdateTask={onUpdateTask}
          onAddMarkdownWidget={onAddMarkdownWidget}
          onArchiveTask={onArchiveTask}
        />
      ))}
    </div>
  );
});
