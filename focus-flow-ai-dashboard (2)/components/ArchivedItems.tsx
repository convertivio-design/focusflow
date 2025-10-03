
import React from 'react';
import type { Task } from '../types';
import { ArchiveIcon } from './icons/ArchiveIcon';
import { ArchiveRestoreIcon } from './icons/ArchiveRestoreIcon';
import { ChevronUpIcon } from './icons/ChevronUpIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';


interface ArchivedItemsProps {
    archivedTasks: Task[];
    isWorkflowBoardArchived: boolean;
    onUnarchiveTask: (id: string) => void;
    onSetWorkflowBoardArchived: (isArchived: boolean) => void;
}

export const ArchivedItems: React.FC<ArchivedItemsProps> = ({
    archivedTasks,
    isWorkflowBoardArchived,
    onUnarchiveTask,
    onSetWorkflowBoardArchived
}) => {
    const [isOpen, setIsOpen] = React.useState(true);
    
    const hasArchivedItems = archivedTasks.length > 0 || isWorkflowBoardArchived;

    if (!hasArchivedItems) {
        return null;
    }

    return (
        <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                    <ArchiveIcon className="w-6 h-6 text-slate-400"/>
                    Archived Items
                </h2>
                 <button onClick={() => setIsOpen(!isOpen)} className="text-slate-400 hover:text-sky-400">
                    {isOpen ? <ChevronUpIcon className="w-6 h-6" /> : <ChevronDownIcon className="w-6 h-6" />}
                </button>
            </div>
            
            {isOpen && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 space-y-4 animate-fade-in">
                    {isWorkflowBoardArchived && (
                         <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                            <p className="text-slate-300">Workflow Board</p>
                            <button
                                onClick={() => onSetWorkflowBoardArchived(false)}
                                className="flex items-center gap-2 text-sm text-sky-300 hover:text-sky-200"
                                title="Restore board"
                            >
                                <ArchiveRestoreIcon className="w-5 h-5" />
                                Restore
                            </button>
                        </div>
                    )}

                    {archivedTasks.map(task => (
                        <div key={task.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                            <p className="text-slate-400 line-through">{task.text}</p>
                            <button
                                onClick={() => onUnarchiveTask(task.id)}
                                className="flex items-center gap-2 text-sm text-sky-300 hover:text-sky-200"
                                title="Restore task"
                            >
                                <ArchiveRestoreIcon className="w-5 h-5" />
                                Restore
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
