

import React, {useState, forwardRef} from 'react';
import { TaskList } from './TaskList';
import { PinnedResources } from './PinnedResources';
import { GeminiCommandBar } from './GeminiCommandBar';
import { ProgressChart } from './ProgressChart';
import { AddTaskForm } from './AddTaskForm';
import { AddWidgetForm } from './AddWidgetForm';
import { KanbanBoard } from './KanbanBoard';
import { IFrameWidget } from './widgets/IFrameWidget';
import { NotepadWidget } from './widgets/NotepadWidget';
import { WeatherWidget } from './widgets/WeatherWidget';
import { GmailWidget } from './widgets/GmailWidget';
import { DriveWidget } from './widgets/DriveWidget';
import { CalendarWidget } from './widgets/CalendarWidget';
import { MarkdownWidget } from './widgets/DocumentWidget';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { XIcon } from './icons/XIcon';
import { ChevronUpIcon } from './icons/ChevronUpIcon';
import { ArchivedItems } from './ArchivedItems';
import { ArchiveIcon } from './icons/ArchiveIcon';


import type { Task, Widget, PinnedResource, KanbanColumn } from '../types';

interface CommandCenterProps {
  tasks: Task[];
  widgets: Widget[];
  pinnedResources: PinnedResource[];
  kanbanColumns: KanbanColumn[];
  onToggleTask: (id: string) => void;
  onAddTask: (text: string) => void;
  onUpdateTask: (id: string, newText: string) => void;
  onAddWidget: (title: string, url: string) => void;
  onRemoveWidget: (id: string) => void;
  onUpdateWidget: (id: string, updatedProps: Partial<Widget>) => void;
  onAddMarkdownWidget: (title: string, content?: string) => void;
  onAddPin: (name: string, link: string) => void;
  onRemovePin: (id: string) => void;
  onMoveCard: (cardId: string, sourceColumnId: string, destColumnId: string, destIndex: number) => void;
  onAddTaskToKanban: (taskId: string, taskText: string, destColumnId: string, destIndex: number) => void;
  onAddCard: (columnId: string, content: string) => void;
  onRemoveCard: (cardId: string, columnId: string) => void;
  onUpdateCard: (cardId: string, columnId: string, newContent: string) => void;
  onCollapse: () => void;
  onArchiveTask: (id: string) => void;
  archivedTasks: Task[];
  onUnarchiveTask: (id: string) => void;
  isWorkflowBoardArchived: boolean;
  onSetWorkflowBoardArchived: (isArchived: boolean) => void;
}

export const CommandCenter = forwardRef<HTMLDivElement, CommandCenterProps>((props, ref) => {
  const {
    tasks, widgets, pinnedResources, kanbanColumns, onToggleTask, onAddTask, onUpdateTask, onAddWidget,
    onRemoveWidget, onUpdateWidget, onAddMarkdownWidget, onAddPin, onRemovePin, onMoveCard, onAddTaskToKanban,
    onAddCard, onRemoveCard, onUpdateCard,
    onCollapse,
    onArchiveTask, archivedTasks, onUnarchiveTask, isWorkflowBoardArchived, onSetWorkflowBoardArchived
  } = props;
    
  const [isAddingWidget, setIsAddingWidget] = useState(false);
  
  const renderWidget = (widget: Widget) => {
    switch (widget.type) {
      case 'iframe':
        return <IFrameWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} />;
      case 'notepad':
        return <NotepadWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} onUpdate={onUpdateWidget} />;
       case 'markdown':
        return <MarkdownWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} onUpdate={onUpdateWidget} />;
      case 'weather':
        return <WeatherWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} />;
      case 'gmail':
        return <GmailWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} />;
      case 'drive':
        return <DriveWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} />;
      case 'calendar':
        return <CalendarWidget key={widget.id} widget={widget} onRemove={onRemoveWidget} />;
      default:
        return null;
    }
  }
  
  return (
    <div className="flex flex-col gap-8 w-full relative animate-fade-in" ref={ref}>
        <button 
            onClick={onCollapse} 
            className="absolute top-0 right-0 p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300" 
            aria-label="Show Daily Brief" 
            title="Show Daily Brief"
        >
            <ChevronUpIcon className="w-6 h-6" />
        </button>
      <GeminiCommandBar onAddMarkdownWidget={onAddMarkdownWidget} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-2xl font-bold text-slate-100">Today's Focus</h2>
                <button 
                  onClick={() => setIsAddingWidget(!isAddingWidget)}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors"
                >
                  {isAddingWidget ? <XIcon className="w-5 h-5"/> : <PlusCircleIcon className="w-5 h-5"/>}
                  {isAddingWidget ? 'Cancel' : 'Add IFrame Widget'}
                </button>
            </div>
            
            {isAddingWidget && (
              <div className="mb-4">
                <AddWidgetForm 
                  onAddWidget={(title, url) => {
                    onAddWidget(title, url);
                    setIsAddingWidget(false);
                  }}
                  onCancel={() => setIsAddingWidget(false)}
                />
              </div>
            )}
            
            <AddTaskForm onAddTask={onAddTask} />
          </div>
          <TaskList 
            tasks={tasks} 
            onToggleTask={onToggleTask}
            onUpdateTask={onUpdateTask}
            onAddMarkdownWidget={onAddMarkdownWidget}
            onArchiveTask={onArchiveTask}
          />
        </div>
        <div className="space-y-8">
          <ProgressChart tasks={tasks} />
          <PinnedResources 
            resources={pinnedResources}
            onAddPin={onAddPin}
            onRemovePin={onRemovePin}
          />
        </div>
      </div>
      
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-slate-100 mb-4">My Dashboard</h2>
        {widgets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {widgets.map(widget => renderWidget(widget))}
          </div>
        ) : (
           <div className="text-center py-12 bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-lg">
             <p className="text-slate-400">Your personal dashboard is empty.</p>
             <p className="text-slate-500 text-sm mt-2">Use the command bar to create notes, or add widgets using the buttons above.</p>
           </div>
        )}
      </div>

       {!isWorkflowBoardArchived && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
                 <h2 className="text-2xl font-bold text-slate-100">Workflow Board</h2>
                 <button 
                    onClick={() => onSetWorkflowBoardArchived(true)}
                    className="p-1.5 rounded-full text-slate-500 hover:bg-slate-700 hover:text-red-400 transition-colors"
                    aria-label="Archive board"
                    title="Archive board"
                 >
                    <ArchiveIcon className="w-5 h-5"/>
                 </button>
            </div>
            <KanbanBoard
                columns={kanbanColumns}
                onMoveCard={onMoveCard}
                onAddTaskToKanban={onAddTaskToKanban}
                onAddCard={onAddCard}
                onRemoveCard={onRemoveCard}
                onUpdateCard={onUpdateCard}
            />
          </div>
       )}

       <ArchivedItems
          archivedTasks={archivedTasks}
          isWorkflowBoardArchived={isWorkflowBoardArchived}
          onUnarchiveTask={onUnarchiveTask}
          onSetWorkflowBoardArchived={onSetWorkflowBoardArchived}
       />
    </div>
  );
});