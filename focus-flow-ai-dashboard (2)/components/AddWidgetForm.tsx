
import React, { useState } from 'react';

interface AddWidgetFormProps {
    onAddWidget: (title: string, url: string) => void;
    onCancel: () => void;
}

export const AddWidgetForm: React.FC<AddWidgetFormProps> = ({ onAddWidget, onCancel }) => {
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim() && url.trim()) {
            onAddWidget(title, url);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 rounded-lg p-4 space-y-4 animate-fade-in">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Widget Title (e.g., 'Project Docs')"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                required
            />
            <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="URL (e.g., https://...)"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                required
            />
            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="bg-slate-600 hover:bg-slate-500 text-slate-200 font-semibold py-2 px-4 rounded-md transition-colors text-sm"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-md transition-colors text-sm"
                >
                    Add Widget
                </button>
            </div>
        </form>
    );
};
