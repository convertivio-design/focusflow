
import React from 'react';
import { KanbanColumn } from './KanbanColumn';
import type { KanbanColumn as KanbanColumnType } from '../types';

interface KanbanBoardProps {
  columns: KanbanColumnType[];
  onMoveCard: (cardId: string, sourceColumnId: string, destColumnId: string, destIndex: number) => void;
  onAddTaskToKanban: (taskId: string, taskText: string, destColumnId: string, destIndex: number) => void;
  onAddCard: (columnId: string, content: string) => void;
  onRemoveCard: (cardId: string, columnId: string) => void;
  onUpdateCard: (cardId: string, columnId: string, newContent: string) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ columns, onMoveCard, onAddTaskToKanban, onAddCard, onRemoveCard, onUpdateCard }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map(column => (
        <KanbanColumn
            key={column.id}
            column={column}
            onMoveCard={onMoveCard}
            onAddTaskToKanban={onAddTaskToKanban}
            onAddCard={onAddCard}
            onRemoveCard={onRemoveCard}
            onUpdateCard={onUpdateCard}
        />
      ))}
    </div>
  );
};
