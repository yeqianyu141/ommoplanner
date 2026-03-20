import React from 'react';
import styles from './MagneticGrid.module.css';

export const MagneticGrid: React.FC = () => {
  // Generate 30 nodes for a 6x5 grid
  const dots = Array.from({ length: 30 }).map((_, i) => i);

  return (
    <div className={styles.container}>
      <div className={styles.gridContainer}>
        {dots.map((id) => (
          <div key={id} className={styles.dotWrapper}>
            <div className={styles.dot} />
          </div>
        ))}
      </div>
    </div>
  );
};
