

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { PlusIcon } from './icons/PlusIcon';
import { ContextMenu } from './ContextMenu';
import { getSuggestedActions } from '../services/geminiService';
import { Spinner } from './Spinner';
import type { Task, SuggestedAction } from '../types';

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onUpdateTask: (id: string, newText: string) => void;
  onAddMarkdownWidget: (title: string, content?: string) => void;
  onArchiveTask: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleTask, onUpdateTask, onAddMarkdownWidget, onArchiveTask }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [actions, setActions] = useState<SuggestedAction[]>([]);
  const [isEditing, setIsEditing] = useState(!task.text);
  const [editText, setEditText] = useState(task.text);
  const [dragging, setDragging] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
        inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = useCallback(() => {
    if (editText.trim() !== task.text) {
        onUpdateTask(task.id, editText.trim());
    }
    setIsEditing(false);
  }, [editText, task.text, task.id, onUpdateTask]);

  const handlePlusClick = useCallback(async () => {
    if (isMenuOpen || isEditing) {
      setIsMenuOpen(false);
      return;
    }
    
    setIsLoading(true);
    setIsMenuOpen(true);
    try {
      const fetchedActions = await getSuggestedActions(task.text);
      const staticAction: SuggestedAction = { action: 'Archive Task', icon: 'archive', type: 'archive' };
      setActions([...fetchedActions, staticAction]);
    } catch (e) {
        console.error("Failed to get suggestions, showing static actions only.", e);
        const staticAction: SuggestedAction = { action: 'Archive Task', icon: 'archive', type: 'archive' };
        setActions([staticAction]);
    }
    finally {
      setIsLoading(false);
    }
  }, [task.text, isMenuOpen, isEditing]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsMenuOpen(false);
    }
  }, []);

  const handleActionClick = (action: SuggestedAction) => {
    setIsMenuOpen(false);
    const encodedText = encodeURIComponent(task.text);
    switch(action.type) {
        case 'new_doc':
            onAddMarkdownWidget(task.text);
            break;
        case 'email':
            window.location.href = `mailto:?subject=${encodedText}`;
            break;
        case 'event':
            window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodedText}`, '_blank');
            break;
        case 'presentation':
             window.open(`https://slides.new`, '_blank');
            break;
        case 'search':
            window.open(`https://google.com/search?q=${encodedText}`, '_blank');
            break;
        case 'archive':
            onArchiveTask(task.id);
            break;
        default:
            alert(`Action '${action.action}' triggered.`);
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, handleClickOutside]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        handleSave();
    }
    if (e.key === 'Escape') {
        setEditText(task.text);
        setIsEditing(false);
    }
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (!task.text || task.completed) {
        e.preventDefault();
        return;
    }
    e.dataTransfer.setData("application/json", JSON.stringify({
        type: 'task-item',
        taskId: task.id,
        text: task.text,
    }));
    setDragging(true);
  };
  
  const handleDragEnd = () => {
    setDragging(false);
  };


  return (
    <div 
      draggable={!isEditing && !!task.text && !task.completed}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`relative group bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex items-center justify-between transition-all duration-300 ${task.completed ? 'bg-slate-800/30 cursor-not-allowed' : 'hover:bg-slate-800 hover:border-sky-500/50 cursor-grab active:cursor-grabbing'} ${dragging ? 'opacity-30' : 'opacity-100'}`}
      onDoubleClick={() => !task.completed && setIsEditing(true)}
    >
      <div className="flex items-center flex-grow">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
          className="h-5 w-5 mr-4 bg-transparent border-slate-600 rounded text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-800 cursor-pointer flex-shrink-0"
          aria-label={`Mark task as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        {isEditing ? (
            <input
                ref={inputRef}
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                className="bg-transparent text-slate-200 w-full focus:outline-none"
                placeholder="Enter task details..."
            />
        ) : (
            <span className={`transition-colors ${task.completed ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{task.text || <span className="text-slate-500">Click to add details...</span>}</span>
        )}
      </div>
      <div className="relative" ref={menuRef}>
        <button
          onClick={handlePlusClick}
          className={`transition-all duration-300 rounded-full flex items-center justify-center h-8 w-8 opacity-0 scale-75 bg-slate-700 text-slate-400 group-hover:opacity-100 group-hover:scale-100 ${isMenuOpen ? '!opacity-100 !scale-100 bg-sky-500 text-white' : ''} disabled:cursor-not-allowed disabled:bg-slate-600`}
          aria-label="Show actions"
          disabled={task.completed || isLoading || isEditing || !task.text}
        >
          {isLoading ? <Spinner size="sm" /> : <PlusIcon className="w-5 h-5" />}
        </button>
        {isMenuOpen && (
          <ContextMenu actions={actions} isLoading={isLoading} onActionClick={handleActionClick}/>
        )}
      </div>
    </div>
  );
};
