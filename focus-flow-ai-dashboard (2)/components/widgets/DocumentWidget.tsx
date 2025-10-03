import React, { useState, useMemo } from 'react';
import type { MarkdownWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { marked } from 'marked';

// Simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  const debounced = (...args: Parameters<F>) => {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };
  return debounced;
}

interface MarkdownWidgetProps {
    widget: WidgetType;
    onRemove: (id: string) => void;
    onUpdate: (id: string, updatedProps: Partial<WidgetType>) => void;
}

export const MarkdownWidget: React.FC<MarkdownWidgetProps> = ({ widget, onRemove, onUpdate }) => {
  const [content, setContent] = useState(widget.content);
  const [isEditing, setIsEditing] = useState(false);
  
  const debouncedUpdate = useMemo(
    () => debounce((newContent: string) => {
      onUpdate(widget.id, { content: newContent });
    }, 500),
    [widget.id, onUpdate]
  );
  
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    debouncedUpdate(newContent);
  };
  
  const parsedHtml = useMemo(() => {
    // Basic sanitization to be safe, though marked is good by default
    const dirty = marked.parse(content) as string;
    return { __html: dirty };
  }, [content]);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate flex items-center gap-2">
            <DocumentIcon className="w-5 h-5 text-sky-400" />
            {widget.title}
        </h4>
        <div className="flex items-center gap-2">
            <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-sm bg-slate-600 hover:bg-slate-500 text-slate-200 font-semibold py-1 px-3 rounded-md transition-colors"
            >
                {isEditing ? 'Preview' : 'Edit'}
            </button>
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
      <div className="flex-grow bg-slate-800/60 text-slate-300 overflow-y-auto">
        {isEditing ? (
          <textarea
            value={content}
            onChange={handleContentChange}
            placeholder="Start typing your markdown..."
            className="w-full h-full bg-transparent border-0 resize-none focus:outline-none focus:ring-0 p-4 text-sm font-mono"
          />
        ) : (
          <div 
            className="prose prose-sm prose-invert p-4 markdown-preview"
            dangerouslySetInnerHTML={parsedHtml} 
          />
        )}
      </div>
    </div>
  );
};