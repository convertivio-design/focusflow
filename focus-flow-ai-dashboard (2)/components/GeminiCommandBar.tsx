
import React, { useState } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { XIcon } from './icons/XIcon';
import { SaveIcon } from './icons/SaveIcon';
import { getGenerativeResponseAsJson } from '../services/geminiService';
import { Spinner } from './Spinner';

interface GeminiCommandBarProps {
    onAddMarkdownWidget: (title: string, content: string) => void;
}

export const GeminiCommandBar: React.FC<GeminiCommandBarProps> = ({ onAddMarkdownWidget }) => {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState<{title: string, content: string} | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setResponse(null);
        setError(null);

        try {
            const result = await getGenerativeResponseAsJson(prompt);
            setResponse(result);
            setPrompt(''); // Clear input on success
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSave = () => {
        if (response) {
            onAddMarkdownWidget(response.title, response.content);
            dismissResponse();
        }
    }
    
    const dismissResponse = () => {
        setResponse(null);
        setError(null);
    }

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask Gemini to do anything (e.g., 'write a blog post about productivity')"
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-12 pr-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all disabled:opacity-50"
                    disabled={isLoading}
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-400 pointer-events-none">
                    {isLoading ? <Spinner size="sm"/> : <SparklesIcon className="w-5 h-5" />}
                </div>
            </form>

            {(response || error) && (
                <div className="absolute top-full mt-3 w-full bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-lg shadow-2xl animate-fade-in z-20">
                    <div className="p-4">
                        {response && (
                             <div>
                                <h4 className="font-bold text-sky-400 mb-2">{response.title}</h4>
                                <p className="text-slate-300 whitespace-pre-wrap max-h-48 overflow-y-auto">{response.content}</p>
                            </div>
                        )}
                        {error && (
                            <div>
                                <h4 className="font-bold text-red-500 mb-2">Error</h4>
                                <p className="text-red-300">{error}</p>
                            </div>
                        )}
                    </div>
                     <div className="flex justify-end items-center gap-2 p-2 bg-slate-900/50 border-t border-slate-700">
                        {response && (
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 text-sm bg-sky-500 hover:bg-sky-600 text-white font-semibold py-1 px-3 rounded-md transition-colors"
                            >
                                <SaveIcon className="w-4 h-4" />
                                Save as Note
                            </button>
                        )}
                        <button 
                            onClick={dismissResponse}
                            className="text-sm bg-slate-600 hover:bg-slate-500 text-slate-200 font-semibold py-1 px-3 rounded-md transition-colors"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};