export interface Book {
  id?: string;
  title: string;
  author: string;
  isbn: string;
  cover_url: string;
  publisher: string; 
  // New input tracking fields
  arc_source?: 'NetGalley' | 'Publisher' | 'Author' | '';
  intended_platforms?: string[];
}

export interface Reminder {
  id: string;
  deadline_date: string;
  platform: string;
  is_sent: boolean;
}

export interface AppNotification {
  id: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface BookQuote {
  id: string;
  page: string;
  text: string;
}