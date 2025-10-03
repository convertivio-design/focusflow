
import React from 'react';
import type { IframeWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { ExternalLinkIcon } from '../icons/ExternalLinkIcon';

interface WidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
}

export const IFrameWidget: React.FC<WidgetProps> = ({ widget, onRemove }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate">{widget.title}</h4>
        <div className="flex items-center gap-2">
            <a
                href={widget.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-full text-slate-500 hover:bg-slate-700 hover:text-slate-200 transition-colors"
                aria-label="Open in new tab"
                title="Open in new tab"
            >
                <ExternalLinkIcon className="w-4 h-4" />
            </a>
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
      <div className="flex-grow bg-slate-900 overflow-hidden rounded-b-lg relative">
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
            <p className="text-sm text-slate-500">
                If content doesn't load, the site may not allow embedding.
                <br /> 
                Use the <ExternalLinkIcon className="inline h-3 w-3" /> icon to open it in a new tab.
            </p>
        </div>
        <iframe
          src={widget.url}
          title={widget.title}
          className="w-full h-full border-0 bg-transparent relative z-10"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
};
