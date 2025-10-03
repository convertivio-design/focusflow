
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DailyBrief } from './components/DailyBrief';
import { CommandCenter } from './components/CommandCenter';
import { Spinner } from './components/Spinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { getTodaysFocusTasks } from './services/geminiService';
import { AlertTriangle } from './components/icons/AlertTriangleIcon';
import { XIcon } from './components/icons/XIcon';
import type { Task, Widget, PinnedResource, MarkdownWidget, KanbanColumn, KanbanCard } from './types';

type AppStatus = 'loading' | 'error' | 'success';

const sampleKanbanData: KanbanColumn[] = [
  { id: 'todo', title: 'To Do', cards: [
    { id: 'kb-1', content: 'Design new landing page mockups' },
    { id: 'kb-2', content: 'Research competitor API documentation' },
    { id: 'kb-3', content: 'Plan Q4 team offsite' },
  ]},
  { id: 'inprogress', title: 'In Progress', cards: [
    { id: 'kb-4', content: 'Develop user authentication flow' },
  ]},
  { id: 'done', title: 'Done', cards: [
    { id: 'kb-5', content: 'Set up CI/CD pipeline for the new service' },
    { id: 'kb-6', content: 'Finalize Q3 OKRs' },
  ]},
];

const App: React.FC = () => {
  const [isDashboardVisible, setIsDashboardVisible] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [archivedTasks, setArchivedTasks] = useState<Task[]>([]);
  const [isWorkflowBoardArchived, setIsWorkflowBoardArchived] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [pinnedResources, setPinnedResources] = useState<PinnedResource[]>([]);
  const [kanbanColumns, setKanbanColumns] = useState<KanbanColumn[]>(sampleKanbanData);
  const [status, setStatus] = useState<AppStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [isErrorVisible, setIsErrorVisible] = useState(true);
  const [userName] = useState('Alex'); // Mock user name
  const dashboardRef = useRef<HTMLDivElement>(null);

  const loadTasks = useCallback(async () => {
    setStatus('loading');
    setError(null);
    setIsErrorVisible(true);
    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set. AI features are disabled.");
      }
      const fetchedTasks = await getTodaysFocusTasks();
      setTasks(fetchedTasks.map(taskText => ({ id: crypto.randomUUID(), text: taskText, completed: false })));
      setStatus('success');
      setError(null);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred while fetching tasks.";
      setError(errorMessage);
      setStatus('error');
    }
  }, []);

  const handleContinueWithSampleData = useCallback(() => {
    setTasks([
      { id: '1', text: 'Draft the project proposal', completed: false },
      { id: '2', text: 'Follow up with the design team', completed: true },
      { id: '3', text: 'Review Q3 performance metrics', completed: false },
    ]);
    setArchivedTasks([
      { id: '4', text: 'Schedule a 15-minute meeting with marketing', completed: false },
    ]);
     setWidgets([
      {
        id: 'widget-drive', type: 'drive', title: 'Recent Drive Files', files: [
          { name: 'Q4 Marketing Strategy.gdoc', type: 'document', owner: 'Olivia', lastModified: '2h ago' },
          { name: 'Sales Projections Q3-Q4.gsheet', type: 'spreadsheet', owner: 'Liam', lastModified: '6h ago' },
          { name: 'Project Phoenix Kick-off.gslides', type: 'presentation', owner: 'You', lastModified: 'Yesterday' },
        ]
      },
      {id: 'widget-md', type: 'markdown', title: 'Meeting Prep Notes', content: '## Key Discussion Points\n* Review of last quarter\'s results.\n* Brainstorming for the new campaign.\n* Final decision on the marketing budget.'},
      {
        id: 'widget-calendar', type: 'calendar', title: 'Today\'s Agenda', events: [
            { time: '11:00 AM', title: 'Product Sync', meetingLink: '#' },
            { time: '1:30 PM', title: '1:1 with Manager' },
            { time: '3:00 PM', title: 'User Research Deep Dive', meetingLink: '#' },
        ]
      },
      {id: 'widget-notepad', type: 'notepad', title: 'Quick Notes', content: '- Remember to pick up milk\n- Idea for new feature: weekly summary email.'},
    ]);
    setPinnedResources([
        { id: 'pin-1', name: 'Company Design System', link: '#' },
        { id: 'pin-2', name: 'Project Phoenix PRD', link: '#' },
    ]);
    setKanbanColumns(sampleKanbanData);
    setIsWorkflowBoardArchived(false);
    setStatus('success');
    setError("Connection to AI service failed. Using sample data.");
    setIsErrorVisible(true);
  }, []);


  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const handleToggleTask = useCallback((taskId: string) => {
    setTasks(currentTasks => currentTasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const handleAddTask = useCallback((taskText: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: taskText,
      completed: false,
    };
    setTasks(currentTasks => [newTask, ...currentTasks]);
  }, []);

  const handleUpdateTask = useCallback((taskId: string, newText: string) => {
    setTasks(currentTasks => currentTasks.map(task => 
      task.id === taskId ? { ...task, text: newText } : task
    ));
  }, []);

  const handleArchiveTask = useCallback((taskId: string) => {
      setTasks(currentTasks => {
          const taskToArchive = currentTasks.find(t => t.id === taskId);
          if (taskToArchive) {
              setArchivedTasks(currentArchived => [...currentArchived, taskToArchive]);
          }
          return currentTasks.filter(t => t.id !== taskId);
      });
  }, []);

  const handleUnarchiveTask = useCallback((taskId: string) => {
      setArchivedTasks(currentArchived => {
          const taskToUnarchive = currentArchived.find(t => t.id === taskId);
          if (taskToUnarchive) {
              setTasks(currentTasks => [{...taskToUnarchive, completed: false}, ...currentTasks]);
          }
          return currentArchived.filter(t => t.id !== taskId);
      });
  }, []);

  const handleSetWorkflowBoardArchived = useCallback((isArchived: boolean) => {
      setIsWorkflowBoardArchived(isArchived);
  }, []);

  const handleAddWidget = useCallback((title: string, url: string) => {
    const newWidget: Widget = {
      id: crypto.randomUUID(),
      type: 'iframe',
      title,
      url,
    };
    setWidgets(currentWidgets => [...currentWidgets, newWidget]);
    setTimeout(() => {
      dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 100);
  }, []);
  
  const handleRemoveWidget = useCallback((widgetId: string) => {
    setWidgets(currentWidgets => currentWidgets.filter(widget => widget.id !== widgetId));
  }, []);

  const handleUpdateWidget = useCallback((widgetId: string, updatedProps: Partial<Widget>) => {
    setWidgets(currentWidgets => currentWidgets.map(widget => 
      widget.id === widgetId ? { ...widget, ...updatedProps } as Widget : widget
    ));
  }, []);

  const handleAddMarkdownWidget = useCallback((title: string, content: string = '') => {
    const newDocWidget: MarkdownWidget = {
        id: crypto.randomUUID(),
        type: 'markdown',
        title: title,
        content: content,
    };
    setWidgets(currentWidgets => [...currentWidgets, newDocWidget]);
    setTimeout(() => {
      dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 100);
  }, []);
  
  const handleAddPin = useCallback((name: string, link: string) => {
    const newPin: PinnedResource = {
      id: crypto.randomUUID(),
      name,
      link,
    };
    setPinnedResources(currentPins => [...currentPins, newPin]);
  }, []);

  const handleRemovePin = useCallback((pinId: string) => {
    setPinnedResources(currentPins => currentPins.filter(pin => pin.id !== pinId));
  }, []);

  const handleAddTaskToKanban = useCallback((taskId: string, taskText: string, destColumnId: string, destIndex: number) => {
      const newCard: KanbanCard = {
          id: crypto.randomUUID(),
          content: taskText
      };

      setKanbanColumns(prevColumns => {
          const newColumns = [...prevColumns];
          const destColumnIndex = newColumns.findIndex(col => col.id === destColumnId);
          if (destColumnIndex > -1) {
              const destColumn = { ...newColumns[destColumnIndex] };
              destColumn.cards = [...destColumn.cards];
              destColumn.cards.splice(destIndex, 0, newCard);
              newColumns[destColumnIndex] = destColumn;
          }
          return newColumns;
      });

      setTasks(currentTasks => currentTasks.filter(task => task.id !== taskId));
  }, []);


  const handleMoveCard = useCallback((cardId: string, sourceColumnId: string, destColumnId: string, destIndex: number) => {
    setKanbanColumns(prevColumns => {
        let cardToMove: KanbanCard | undefined;
        const newColumns = [...prevColumns];

        const sourceColumn = newColumns.find(col => col.id === sourceColumnId);
        if (!sourceColumn) return prevColumns;
        
        const newSourceColumn = {...sourceColumn, cards: [...sourceColumn.cards]};
        const cardIndexInSource = newSourceColumn.cards.findIndex(card => card.id === cardId);
        if (cardIndexInSource === -1) return prevColumns;

        // Remove card from source
        [cardToMove] = newSourceColumn.cards.splice(cardIndexInSource, 1);
        if (!cardToMove) return prevColumns;
        newColumns[newColumns.findIndex(col => col.id === sourceColumnId)] = newSourceColumn;

        // Add card to destination
        const destColumn = newColumns.find(col => col.id === destColumnId);
        if (!destColumn) return prevColumns; // Should not happen
        
        const newDestColumn = {...destColumn, cards: [...destColumn.cards]};
        newDestColumn.cards.splice(destIndex, 0, cardToMove);
        newColumns[newColumns.findIndex(col => col.id === destColumnId)] = newDestColumn;

        return newColumns;
    });
  }, []);

  const handleAddCard = useCallback((columnId: string, content: string) => {
    const newCard: KanbanCard = {
      id: crypto.randomUUID(),
      content,
    };
    setKanbanColumns(prevColumns => {
      return prevColumns.map(column => {
        if (column.id === columnId) {
          return {
            ...column,
            cards: [...column.cards, newCard],
          };
        }
        return column;
      });
    });
  }, []);

  const handleRemoveCard = useCallback((cardId: string, columnId: string) => {
    setKanbanColumns(prevColumns =>
      prevColumns.map(column => {
        if (column.id === columnId) {
          return {
            ...column,
            cards: column.cards.filter(card => card.id !== cardId),
          };
        }
        return column;
      })
    );
  }, []);

  const handleUpdateCard = useCallback((cardId: string, columnId: string, newContent: string) => {
    setKanbanColumns(prevColumns =>
      prevColumns.map(column => {
        if (column.id === columnId) {
          return {
            ...column,
            cards: column.cards.map(card =>
              card.id === cardId ? { ...card, content: newContent } : card
            ),
          };
        }
        return column;
      })
    );
  }, []);


  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return `Good morning, ${userName}.`;
    if (hour < 18) return `Good afternoon, ${userName}.`;
    return `Good evening, ${userName}.`;
  };

  if (status === 'loading') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
            <Spinner />
            <p className="mt-4 text-slate-400">Curating your focus for today...</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return <ErrorDisplay error={error} onRetry={loadTasks} onContinue={handleContinueWithSampleData} />;
  }
  
  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans p-4 sm:p-8 flex flex-col items-center transition-all duration-500 ease-in-out">
      <div className="w-full max-w-7xl mx-auto">
        {error && isErrorVisible && (
             <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-6 flex items-center justify-between animate-fade-in">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div>
                      <strong className="font-bold">Notice:</strong>
                      <span className="block sm:inline ml-2">{error}</span>
                  </div>
                </div>
                <button onClick={() => setIsErrorVisible(false)} className="p-1 rounded-full hover:bg-yellow-800/50" aria-label="Dismiss notice">
                    <XIcon className="w-5 h-5"/>
                </button>
            </div>
        )}
        
        <div className="grid grid-cols-1 transition-all duration-700 ease-in-out" style={{ gridTemplateRows: isDashboardVisible ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
                <CommandCenter 
                    tasks={tasks} 
                    widgets={widgets}
                    pinnedResources={pinnedResources}
                    kanbanColumns={kanbanColumns}
                    onToggleTask={handleToggleTask}
                    onAddTask={handleAddTask}
                    onUpdateTask={handleUpdateTask}
                    onAddWidget={handleAddWidget}
                    onRemoveWidget={handleRemoveWidget}
                    onUpdateWidget={handleUpdateWidget}
                    onAddMarkdownWidget={handleAddMarkdownWidget}
                    onAddPin={handleAddPin}
                    onRemovePin={handleRemovePin}
                    onMoveCard={handleMoveCard}
                    onAddTaskToKanban={handleAddTaskToKanban}
                    onAddCard={handleAddCard}
                    onRemoveCard={handleRemoveCard}
                    onUpdateCard={handleUpdateCard}
                    ref={dashboardRef}
                    onCollapse={() => setIsDashboardVisible(false)}
                    onArchiveTask={handleArchiveTask}
                    archivedTasks={archivedTasks}
                    onUnarchiveTask={handleUnarchiveTask}
                    isWorkflowBoardArchived={isWorkflowBoardArchived}
                    onSetWorkflowBoardArchived={handleSetWorkflowBoardArchived}
                />
            </div>
        </div>

        <div className="grid grid-cols-1 transition-all duration-700 ease-in-out" style={{ gridTemplateRows: !isDashboardVisible ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
                <DailyBrief 
                    greeting={getGreeting()}
                    tasks={tasks}
                    onExpand={() => setIsDashboardVisible(true)}
                    onToggleTask={handleToggleTask}
                    onUpdateTask={handleUpdateTask}
                    onAddMarkdownWidget={handleAddMarkdownWidget}
                    onArchiveTask={handleArchiveTask}
                />
            </div>
        </div>
      </div>
    </div>
  );
};

export default App;
