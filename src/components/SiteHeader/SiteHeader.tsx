import React from 'react';
import styles from './SiteHeader.module.css';

export const SiteHeader: React.FC = () => {
  return (
    <header className={styles.siteHeader}>
        <div className={styles.headerLogo}>Journaling</div>
        
        <nav className={styles.headerNav}>
            <a href="#" className={styles.active}>ARCHIVES</a>
            <a href="#years">YEARS</a>
            <a href="#months">MONTHS</a>
        </nav>
        
        <div className={styles.headerIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="10" r="3"></circle>
                <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path>
            </svg>
        </div>
    </header>
  );
};
