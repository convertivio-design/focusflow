
import React from 'react';
import type { CalendarWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { CalendarIcon } from '../icons/CalendarIcon';

interface CalendarWidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ widget, onRemove }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-teal-400" />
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
      <div className="flex-grow bg-slate-800/60 p-4 space-y-4 overflow-y-auto">
        {widget.events.map((event, index) => (
            <div key={index} className="flex gap-4">
                <div className="text-right text-sm text-slate-400 w-20 flex-shrink-0">{event.time}</div>
                <div className="flex-grow pb-4 border-l-2 border-slate-700 pl-4 relative">
                    <div className="absolute -left-[7px] top-1 w-3 h-3 bg-slate-600 rounded-full border-2 border-slate-800"></div>
                    <p className="font-bold text-slate-200">{event.title}</p>
                    {event.meetingLink && (
                        <a 
                            href={event.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-sky-500 hover:bg-sky-600 text-white font-semibold py-1 px-2 rounded-full transition-colors inline-block mt-2"
                        >
                            Join Meeting
                        </a>
                    )}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};
