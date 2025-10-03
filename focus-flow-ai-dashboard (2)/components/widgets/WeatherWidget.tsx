
import React from 'react';
import type { WeatherWidget as WidgetType } from '../../types';
import { XIcon } from '../icons/XIcon';
import { SunIcon } from '../icons/SunIcon';
import { CloudIcon } from '../icons/CloudIcon';

interface WeatherWidgetProps {
  widget: WidgetType;
  onRemove: (id: string) => void;
}

const conditionIcons = {
    'Sunny': <SunIcon className="w-16 h-16 text-yellow-400" />,
    'Cloudy': <CloudIcon className="w-16 h-16 text-slate-400" />,
    'Rainy': <CloudIcon className="w-16 h-16 text-blue-400" />, // Simple reuse for rainy
};


export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ widget, onRemove }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col h-[400px] animate-fade-in">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 flex-shrink-0">
        <h4 className="font-bold text-slate-200 truncate">{widget.title}</h4>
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
      <div className="flex-grow bg-slate-800/60 flex flex-col items-center justify-center text-center p-4">
          {conditionIcons[widget.condition] || conditionIcons['Cloudy']}
          <p className="text-6xl font-bold text-slate-100 mt-4">{widget.temperature}°</p>
          <p className="text-xl text-slate-300">{widget.condition}</p>
          <p className="text-sm text-slate-400 mt-2">{widget.location}</p>
      </div>
    </div>
  );
};
