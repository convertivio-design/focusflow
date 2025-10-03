
export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface SuggestedAction {
  action: string;
  icon: string;
  // A hint for what to do. 'new_doc', 'email', 'event', 'search', 'presentation', 'archive'
  type: string; 
}

export interface PinnedResource {
  id: string;
  name: string;
  link: string;
}

// --- Widget Types ---
// A base interface that all widgets share
export interface BaseWidget {
  id: string;
  title: string;
}

export interface IframeWidget extends BaseWidget {
  type: 'iframe';
  url: string;
}

export interface NotepadWidget extends BaseWidget {
  type: 'notepad';
  content: string;
}

export interface MarkdownWidget extends BaseWidget {
  type: 'markdown';
  content: string; // Markdown content
}

export interface WeatherWidget extends BaseWidget {
    type: 'weather';
    location: string;
    // In a real app, this data would be fetched
    temperature: number;
    condition: 'Sunny' | 'Cloudy' | 'Rainy';
}

export interface GmailWidget extends BaseWidget {
  type: 'gmail';
  emails: { from: string, subject: string, snippet: string, unread: boolean }[];
}

export interface DriveWidget extends BaseWidget {
  type: 'drive';
  files: { name: string, type: 'document' | 'spreadsheet' | 'presentation', owner: string, lastModified: string }[];
}

export interface CalendarWidget extends BaseWidget {
  type: 'calendar';
  events: { time: string, title: string, meetingLink?: string }[];
}


export type Widget = IframeWidget | NotepadWidget | WeatherWidget | GmailWidget | DriveWidget | CalendarWidget | MarkdownWidget;


// --- Kanban Types ---
export interface KanbanCard {
  id: string;
  content: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}
