import React, { useState } from 'react';
import styles from './AccordionGallery.module.css';

const YEAR_ITEMS = [
  { year: '2018', title: 'Soundtrack Shop', shape: 'circle' },
  { year: '2019', title: 'B&Breakfast', shape: 'square' },
  { year: '2020', title: 'Made With Gsap', shape: 'triangle' },
  { year: '2021', title: 'Kara Spring Collection', shape: 'arch' },
  { year: '2022', title: 'Le Murmure', shape: 'circle' },
  { year: '2023', title: 'Mars Collection', shape: 'square' },
  { year: '2024', title: 'Made With Gsap', shape: 'star' },
  { year: '2025', title: 'Chair Supply', shape: 'arch' },
  { year: '2026', title: 'Coton Collection', shape: 'circle' },
  { year: '2027', title: 'Canal Street Caffe', shape: 'square' }
] as const;

export const AccordionGallery: React.FC = () => {
  const [activeYear, setActiveYear] = useState<string>('2023');

  return (
    <div id="years" className={styles.accordionContainer}>
      {YEAR_ITEMS.map((item) => (
        <div 
          key={item.year} 
          className={`${styles.accordionItem} ${activeYear === item.year ? styles.activeYear : ''}`}
          onMouseEnter={() => setActiveYear(item.year)}
        >
          <div className={styles.yearLabel}>{item.year}</div>
          <div className={styles.contentWrapper}>
            <div className={`${styles.geoShape} ${styles[`shape${item.shape.charAt(0).toUpperCase() + item.shape.slice(1)}`]}`}></div>
          </div>
        </div>
      ))}
    </div>
  );
};
