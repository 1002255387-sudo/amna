export type SlideType = 'intro' | 'circle' | 'text-highlight' | 'grid-cards' | 'timeline' | 'goals' | 'list' | 'columns';

export interface SlideData {
  id: number;
  type: SlideType;
  title: string;
  subtitle?: string;
  content?: any;
  extra?: any;
}

export interface NavProps {
  current: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}
