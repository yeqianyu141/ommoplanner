import { FC } from 'react';

interface FallingTextProps {
  text?: string;
  highlightWords?: string[];
  trigger?: 'auto' | 'hover' | 'click' | 'scroll';
  backgroundColor?: string;
  wireframes?: boolean;
  gravity?: number;
  mouseConstraintStiffness?: number;
  fontSize?: string;
  highlightClass?: string;
  textStyle?: import('react').CSSProperties;
  forceDrop?: boolean;
  onTrigger?: () => void;
}

declare const FallingText: FC<FallingTextProps>;
export default FallingText;
