export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readingTime: string;
}

export interface Trade {
  id: string;
  pair: string;
  type: 'Long' | 'Short';
  entry: string;
  sl: string;
  tp: string;
  rr: string;
  result: 'Win' | 'Loss';
  date: string;
  session: string;
  lesson: string;
}

export interface EBook {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
}

export interface Backtest {
  id: string;
  strategy: string;
  pair: string;
  winRate: string;
  totalTrades: number;
  result: string;
}
