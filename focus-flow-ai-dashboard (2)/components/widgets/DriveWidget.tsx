
import React from 'react';
import type { DriveWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { DriveIcon } from '../icons/DriveIcon';
import { GoogleDocsIcon } from '../icons/GoogleDocsIcon';
import { GoogleSheetsIcon } from '../icons/GoogleSheetsIcon';
import { GoogleSlidesIcon } from '../icons/GoogleSlidesIcon';

interface DriveWidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
}

const fileIcons = {
    'document': <GoogleDocsIcon className="w-6 h-6 flex-shrink-0" />,
    'spreadsheet': <GoogleSheetsIcon className="w-6 h-6 flex-shrink-0" />,
    'presentation': <GoogleSlidesIcon className="w-6 h-6 flex-shrink-0" />,
}

export const DriveWidget: React.FC<DriveWidgetProps> = ({ widget, onRemove }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate flex items-center gap-2">
            <DriveIcon className="w-5 h-5 text-yellow-400" />
            {widget.title}
        </h4>
        <button
            onClick={() => onRemove(widget.id)}
            className="p-1 rounded-full text-slate-500 hover:bg-slate-700 hover:text-slate-200 transition-colors"
            aria-label="Remove widget"
            title="Remove widget"
        >
            <XIcon className="w-4 h-4" />
        </button>
      </header>
      <div className="flex-grow bg-slate-800/60 p-2 overflow-y-auto">
        <ul className="space-y-1">
            {widget.files.map((file, index) => (
                <li key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-700/50 cursor-pointer">
                    {fileIcons[file.type]}
                    <div className="flex-grow truncate">
                        <p className="text-slate-200 text-sm truncate">{file.name}</p>
                        <p className="text-slate-400 text-xs">
                           Modified by {file.owner} {file.lastModified}
                        </p>
                    </div>
                </li>
            ))}
        </ul>
      </div>
    </div>
  );
};
