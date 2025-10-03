

import React, { useState, useMemo } from 'react';
import { marked } from 'marked';
import { XIcon } from './icons/XIcon';
import type { KanbanCard as KanbanCardType } from '../types';

interface KanbanCardProps {
  card: KanbanCardType;
  sourceColumnId: string;
  onRemoveCard: (cardId: string, columnId: string) => void;
  onUpdateCard: (cardId: string, columnId: string, newContent: string) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ card, sourceColumnId, onRemoveCard, onUpdateCard }) => {
    const [dragging, setDragging] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(card.content);
    
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData("application/json", JSON.stringify({
            type: 'kanban-card',
            cardId: card.id,
            sourceColumnId: sourceColumnId
        }));
        setDragging(true);
    };
    
    const handleDragEnd = () => {
        setDragging(false);
    };

    const handleSave = () => {
        if (editText.trim() !== card.content) {
            onUpdateCard(card.id, sourceColumnId, editText.trim());
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        }
        if (e.key === 'Escape') {
            setEditText(card.content);
            setIsEditing(false);
        }
    };
    
    const startEditing = () => {
        if (!dragging) {
            setIsEditing(true);
        }
    }

    const parsedHtml = useMemo(() => {
      const dirty = marked.parse(card.content, { breaks: true }) as string;
      return { __html: dirty };
    }, [card.content]);

  return (
    <div
      data-id={card.id}
      draggable={!isEditing}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDoubleClick={startEditing}
      className={`relative group kanban-card bg-slate-700/70 border border-slate-600 rounded-lg p-3 text-sm text-slate-300 hover:bg-slate-700 hover:border-sky-600/50 transition-all ${dragging ? 'opacity-30' : 'opacity-100'} ${!isEditing ? 'cursor-grab active:cursor-grabbing' : ''}`}
    >
      {isEditing ? (
        <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="w-full bg-slate-900/50 border-none rounded-md py-1 px-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm resize-none font-mono"
            autoFocus
            rows={Math.max(3, editText.split('\n').length)}
        />
      ) : (
        <>
            <div 
              className="prose prose-sm prose-invert max-w-none kanban-card-preview"
              dangerouslySetInnerHTML={parsedHtml} 
            />
            <button
                onClick={() => onRemoveCard(card.id, sourceColumnId)}
                className="absolute top-1 right-1 p-1 rounded-full text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove card"
            >
                <XIcon className="w-3 h-3" />
            </button>
        </>
      )}
    </div>
  );
};
