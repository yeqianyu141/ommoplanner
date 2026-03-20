import React from 'react';
import styles from './Doodle.module.css';

interface DoodleProps {
  imageSrc: string;
  altText: string;
  top: string;
  left: string;
  animation: 'float' | 'floatReverse';
  delay: string;
  width?: string;
  opacity?: number;
  isDropped?: boolean;
}

export const Doodle: React.FC<DoodleProps> = ({ 
  imageSrc, 
  altText, 
  top, 
  left, 
  animation, 
  delay,
  width = '180px',
  opacity = 0.8,
  isDropped = false
}) => {
  return (
    <div 
      className={`${styles.doodleContainer} ${isDropped ? styles.fallen : ''}`}
      style={{
        top,
        left,
        width,
        height: width,
        animationName: isDropped ? 'none' : animation,
        animationDuration: '6s',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'ease-in-out',
        animationDelay: delay,
      }}
    >
      <img 
        src={imageSrc} 
        alt={altText} 
        className={styles.doodleImage}
        style={{ opacity }}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement?.classList.add(styles.showFallback);
        }}
      />
      <span className={styles.fallbackText}>[{altText}]</span>
    </div>
  );
};
