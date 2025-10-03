
import React from 'react';
import type { GmailWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { GmailIcon } from '../icons/GmailIcon';

interface GmailWidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
}

export const GmailWidget: React.FC<GmailWidgetProps> = ({ widget, onRemove }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate flex items-center gap-2">
            <GmailIcon className="w-5 h-5 text-red-400" />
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
      <div className="flex-grow bg-slate-800/60 p-2 space-y-2 overflow-y-auto">
        {widget.emails.map((email, index) => (
            <div key={index} className={`p-3 rounded-lg cursor-pointer transition-colors ${email.unread ? 'bg-sky-900/40 hover:bg-sky-900/60' : 'hover:bg-slate-700/50'}`}>
                <div className="flex justify-between items-start">
                    <p className={`font-bold text-sm ${email.unread ? 'text-sky-300' : 'text-slate-300'}`}>{email.from}</p>
                    {email.unread && <div className="w-2 h-2 bg-sky-400 rounded-full flex-shrink-0 mt-1"></div>}
                </div>
                <p className="text-slate-300 text-sm truncate">{email.subject}</p>
                <p className="text-slate-400 text-xs truncate">{email.snippet}</p>
            </div>
        ))}
      </div>
    </div>
  );
};
