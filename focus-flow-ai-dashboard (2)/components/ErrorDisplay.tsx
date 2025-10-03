
import React from 'react';
import { AlertTriangle } from './icons/AlertTriangleIcon';
import { RefreshCwIcon } from './icons/RefreshCwIcon';

interface ErrorDisplayProps {
  error: string | null;
  onRetry: () => void;
  onContinue: () => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, onRetry, onContinue }) => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-900 text-white animate-fade-in">
      <div className="text-center max-w-md mx-auto p-4">
        <AlertTriangle className="w-12 h-12 mx-auto text-red-500 mb-4" />
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Connection Error</h1>
        <p className="text-slate-400 mb-6">
          Focus Flow couldn't connect to the AI service. This might be a temporary issue with the network or the service configuration.
        </p>
        {error && (
          <div className="bg-slate-800 text-left text-sm text-red-300 p-3 rounded-md mb-8 font-mono">
            <strong>Details:</strong> {error}
          </div>
        )}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={onRetry}
            className="flex items-center justify-center bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300"
          >
            <RefreshCwIcon className="w-5 h-5 mr-2" />
            Retry
          </button>
          <button
            onClick={onContinue}
            className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-3 px-6 rounded-full transition-colors duration-300"
          >
            Continue with Sample Data
          </button>
        </div>
      </div>
    </div>
  );
};
