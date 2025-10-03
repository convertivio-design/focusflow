
import React, { useState } from 'react';
import { LinkIcon } from './icons/LinkIcon';
import { XIcon } from './icons/XIcon';
import { PlusIcon } from './icons/PlusIcon';
import type { PinnedResource } from '../types';

interface PinnedResourcesProps {
  resources: PinnedResource[];
  onAddPin: (name: string, link: string) => void;
  onRemovePin: (id: string) => void;
}

export const PinnedResources: React.FC<PinnedResourcesProps> = ({ resources, onAddPin, onRemovePin }) => {
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && link.trim()) {
      onAddPin(name, link);
      setName('');
      setLink('');
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="font-bold text-slate-100 text-xl mb-4">Pinned Resources</h3>
      <ul className="space-y-3 mb-4">
        {resources.map((resource) => (
          <li key={resource.id} className="flex items-center justify-between group">
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-slate-400 hover:text-sky-400 transition-colors duration-200 truncate"
            >
              <LinkIcon className="w-4 h-4 mr-3 flex-shrink-0 text-slate-500 group-hover:text-sky-400" />
              <span className="truncate">{resource.name}</span>
            </a>
            <button
                onClick={() => onRemovePin(resource.id)}
                className="p-1 rounded-full text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                aria-label="Remove pin"
            >
                <XIcon className="w-4 h-4" />
            </button>
          </li>
        ))}
         {resources.length === 0 && !isAdding && (
          <p className="text-sm text-slate-500 text-center py-2">No pinned resources yet.</p>
        )}
      </ul>
      {isAdding ? (
        <form onSubmit={handleSubmit} className="space-y-3 animate-fade-in">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Resource Name"
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
            required
          />
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://..."
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
            required
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="bg-slate-600 hover:bg-slate-500 text-slate-200 font-semibold py-1 px-3 rounded-md transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-1 px-3 rounded-md transition-colors text-sm"
            >
              Add Pin
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-sky-400 border-2 border-dashed border-slate-700 hover:border-sky-500/50 rounded-lg p-2 transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          Add a Pinned Resource
        </button>
      )}
    </div>
  );
};