
import React, { useState } from 'react';
import type { NotepadWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { ClipboardListIcon } from '../icons/ClipboardListIcon';

interface NotepadWidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updatedProps: Partial<WidgetType>) => void;
}

export const NotepadWidget: React.FC<NotepadWidgetProps> = ({ widget, onRemove, onUpdate }) => {
  const [content, setContent] = useState(widget.content);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    // This could be debounced in a real app
    onUpdate(widget.id, { content: e.target.value });
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate flex items-center gap-2">
            <ClipboardListIcon className="w-5 h-5 text-sky-400" />
            {widget.title}
        </h4>
        <div className="flex items-center gap-2">
            <button
              onClick={() => onRemove(widget.id)}
              className="p-1 rounded-full text-slate-500 hover:bg-slate-700 hover:text-slate-200 transition-colors"
              aria-label="Remove widget"
              title="Remove widget"
            >
              <XIcon className="w-4 h-4" />
            </button>
        </div>
      </header>
      <div className="flex-grow bg-slate-800/60 p-1">
        <textarea
          value={content}
          onChange={handleContentChange}
          placeholder="Start typing..."
          className="w-full h-full bg-transparent border-0 text-slate-300 placeholder-slate-500 resize-none focus:outline-none focus:ring-0 p-3 text-sm"
        />
      </div>
    </div>
  );
};
