
import React, { useState } from 'react';
import { KanbanCard } from './KanbanCard';
import { DropIndicator } from './DropIndicator';
import { PlusIcon } from './icons/PlusIcon';
import { XIcon } from './icons/XIcon';
import type { KanbanColumn as KanbanColumnType } from '../types';

interface KanbanColumnProps {
  column: KanbanColumnType;
  onMoveCard: (cardId: string, sourceColumnId: string, destColumnId:string, destIndex: number) => void;
  onAddTaskToKanban: (taskId: string, taskText: string, destColumnId: string, destIndex: number) => void;
  onAddCard: (columnId: string, content: string) => void;
  onRemoveCard: (cardId: string, columnId: string) => void;
  onUpdateCard: (cardId: string, columnId: string, newContent: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ column, onMoveCard, onAddTaskToKanban, onAddCard, onRemoveCard, onUpdateCard }) => {
    const [active, setActive] = useState(false);
    const [dropIndex, setDropIndex] = useState<number | null>(null);
    const [isAdding, setIsAdding] = useState(false);
    const [newCardContent, setNewCardContent] = useState("");

    const getDropIndex = (e: React.DragEvent, cardElements: HTMLDivElement[]) => {
        const mouseY = e.clientY;
        if (cardElements.length === 0) {
            return 0;
        }

        const closest = cardElements.reduce(
            (closest, child, idx) => {
                const box = child.getBoundingClientRect();
                const offset = mouseY - (box.top + box.height / 2);

                if (offset < 0 && offset > closest.offset) {
                    return { offset: offset, index: idx };
                } else {
                    return closest;
                }
            },
            { offset: Number.NEGATIVE_INFINITY, index: cardElements.length }
        );

        return closest.index;
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!active) setActive(true);
        const cardsContainer = e.currentTarget;
        const cards = Array.from(cardsContainer.children).filter(child => child.classList.contains('kanban-card')) as HTMLDivElement[];
        const newIndex = getDropIndex(e, cards);
        if (newIndex !== dropIndex) {
            setDropIndex(newIndex);
        }
    };

    const handleDragLeave = () => {
        setDropIndex(null);
        setActive(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        
        try {
            const data = JSON.parse(e.dataTransfer.getData("application/json"));
            const finalDropIndex = dropIndex !== null ? dropIndex : column.cards.length;

            if (data.type === 'kanban-card') {
                onMoveCard(data.cardId, data.sourceColumnId, column.id, finalDropIndex);
            } else if (data.type === 'task-item') {
                onAddTaskToKanban(data.taskId, data.text, column.id, finalDropIndex);
            }
            
        } catch (error) {
            console.error("Failed to parse drag data", error);
        }

        setDropIndex(null);
        setActive(false);
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newCardContent.trim()) {
            onAddCard(column.id, newCardContent.trim());
            setNewCardContent("");
            setIsAdding(false);
        }
    };
  
  return (
    <div className="bg-slate-800/50 rounded-lg p-3 flex flex-col">
      <h3 className="font-bold text-slate-300 mb-4 px-1 flex justify-between items-center flex-shrink-0">
        <span>{column.title}</span>
        <span className="text-sm font-normal text-slate-400 bg-slate-700/50 rounded-full px-2 py-0.5">{column.cards.length}</span>
      </h3>
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-grow space-y-2 min-h-[150px] transition-all rounded-md p-1 flex flex-col ${active ? 'border-2 border-dashed border-sky-400 bg-slate-700/50' : 'border-2 border-transparent'}`}
      >
        <div className="space-y-2">
            {column.cards.map((card, index) => (
                <React.Fragment key={card.id}>
                    <DropIndicator isVisible={dropIndex === index} />
                    <KanbanCard card={card} sourceColumnId={column.id} onRemoveCard={onRemoveCard} onUpdateCard={onUpdateCard}/>
                </React.Fragment>
            ))}
            <DropIndicator isVisible={dropIndex === column.cards.length && column.cards.length > 0} />
        </div>
         
         {column.cards.length === 0 && !active && dropIndex === null && (
            <div className="flex-grow flex items-center justify-center text-center text-sm text-slate-500">
                <span>Drop items here</span>
            </div>
        )}
        {dropIndex === 0 && column.cards.length === 0 && <DropIndicator isVisible={true} />}


        <div className="mt-auto pt-2">
             {isAdding ? (
                <form onSubmit={handleAddSubmit} className="mt-2 animate-fade-in">
                    <textarea
                        value={newCardContent}
                        onChange={(e) => setNewCardContent(e.target.value)}
                        placeholder="Enter card content..."
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                        autoFocus
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') setIsAdding(false);
                        }}
                    />
                    <div className="flex items-center gap-2 mt-2">
                        <button type="submit" className="text-sm bg-sky-500 hover:bg-sky-600 text-white font-semibold py-1 px-3 rounded-md transition-colors">
                            Add Card
                        </button>
                        <button type="button" onClick={() => setIsAdding(false)} className="p-1 rounded-full text-slate-500 hover:text-white transition-colors" aria-label="Cancel">
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            ) : (
                <button
                    onClick={() => setIsAdding(true)}
                    className="w-full flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-sky-400 rounded-lg p-2 transition-colors hover:bg-slate-700/50"
                >
                    <PlusIcon className="w-4 h-4" />
                    Add a card
                </button>
            )}
        </div>
      </div>
    </div>
  );
};