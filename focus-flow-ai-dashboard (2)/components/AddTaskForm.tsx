
import React, { useState } from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface AddTaskFormProps {
  onAddTask: (text: string) => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTask(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task (or leave blank to fill in later)"
        className="flex-grow bg-slate-800/70 border border-slate-700 rounded-lg py-2 px-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
      />
      <button
        type="submit"
        className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
        aria-label="Add new task"
      >
        <PlusIcon className="w-5 h-5" />
      </button>
    </form>
  );
};