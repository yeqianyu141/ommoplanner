import React from 'react';
import styles from './NotebookBox.module.css';

interface NotebookBoxProps {
  imageSrc: string;
}

export const NotebookBox: React.FC<NotebookBoxProps> = ({ imageSrc }) => {
  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const event = new CustomEvent('notebook-hover', { 
       detail: { 
         clientX: rect.left + rect.width / 2, 
         clientY: rect.top + rect.height / 2 
       } 
    });
    window.dispatchEvent(event);
  };

  return (
    <div 
      className={styles.notebookWrapper} 
      onMouseEnter={handleMouseEnter}
    >
      {/* 
        This is the placeholder container. When the image is missing, 
        it shows a styled dashed box. When the user drops the image, 
        it will display the image instead.
      */}
      <div className={styles.notebookPlaceholder}>
        <img 
          src={imageSrc} 
          alt="Notebook planner" 
          className={styles.notebookImage}
          onError={(e) => {
            // Fallback if image doesn't exist yet
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement?.classList.add(styles.showFallback);
          }}
        />
        <span className={styles.fallbackText}>[Place notebook.png here]</span>
      </div>
    </div>
  );
};
