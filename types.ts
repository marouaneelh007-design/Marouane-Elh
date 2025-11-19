export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'meats' | 'sides' | 'spirits' | 'specials';
  image?: string;
}

export interface SpecialItem {
  dishName: string;
  description: string;
  price: number;
  pairingSuggestion: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}