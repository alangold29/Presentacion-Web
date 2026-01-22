
export interface SectionProps {
  isActive: boolean;
  onNext?: () => void;
}

export enum Direction {
  UP = -1,
  DOWN = 1
}
