
import React from 'react';
import type { SuggestedAction } from '../types';
import { DocumentIcon } from './icons/DocumentIcon';
import { EmailIcon } from './icons/EmailIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { SearchIcon } from './icons/SearchIcon';
import { PresentationIcon } from './icons/PresentationIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { Spinner } from './Spinner';
import { ArchiveIcon } from './icons/ArchiveIcon';

interface ContextMenuProps {
  actions: SuggestedAction[];
  isLoading: boolean;
  onActionClick: (action: SuggestedAction) => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  document: <DocumentIcon className="w-4 h-4 mr-2" />,
  email: <EmailIcon className="w-4 h-4 mr-2" />,
  calendar: <CalendarIcon className="w-4 h-4 mr-2" />,
  search: <SearchIcon className="w-4 h-4 mr-2" />,
  presentation: <PresentationIcon className="w-4 h-4 mr-2" />,
  archive: <ArchiveIcon className="w-4 h-4 mr-2" />,
  default: <SparklesIcon className="w-4 h-4 mr-2" />,
};

export const ContextMenu: React.FC<ContextMenuProps> = ({ actions, isLoading, onActionClick }) => {
  return (
    <div className="absolute right-0 top-full mt-2 w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl z-10 overflow-hidden animate-fade-in-up">
      <div className="p-2">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <Spinner />
          </div>
        ) : (
          actions.map((action, index) => (
            <button
              key={index}
              className="w-full text-left px-3 py-2 text-slate-300 rounded-md hover:bg-sky-500 hover:text-white flex items-center transition-colors duration-200"
              onClick={() => onActionClick(action)}
            >
              {iconMap[action.icon] || iconMap.default}
              <span>{action.action}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
