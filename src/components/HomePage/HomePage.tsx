import React, { useState } from 'react';
import styles from './HomePage.module.css';
import { NotebookBox } from '../NotebookBox/NotebookBox';
import { Doodle } from '../Doodle/Doodle';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import ShapeGrid from '../ShapeGrid/ShapeGrid';
import FallingText from '../FallingText/FallingText';

const HIGHLIGHT_WORDS = ["FRAGMENTS", "SCATTERED", "STARS", "DIGITAL", "QUILT", "GLOW"];

export const HomePage: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div 
      className={styles.container} 
      onClick={() => !isStarted && setIsStarted(true)} /* 点击页面任意空白区域都能直接触发文字碎裂！绝对不会错过交互 */
    >
      <SiteHeader />
      {/* Interactive Background Elements */}
      <div style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 1, pointerEvents: 'none' }}>
        <ShapeGrid
          speed={0.4}
          squareSize={40}
          direction="diagonal"
          borderColor="rgba(25, 118, 210, 0.25)"
          hoverFillColor="#1976D2"
          shape="square"
          hoverTrailAmount={0}
        />
      </div>

      {/* Floating Doodles */}
      <main className={styles.mainGrid}>
        {/* The center notebook */}
        <NotebookBox imageSrc="/assets/book.png?v=2" />

        {/* Start GUI directly embedded in the Notebook overlay layer */}
        {isStarted && (
          <div 
            className={styles.startUI}
            onClick={(e) => {
              e.stopPropagation();
              document.getElementById('years')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            START
          </div>
        )}

        {/* 3 scattered hand-drawn doodles */}
        <Doodle 
          imageSrc="/assets/doodle4.png" 
          altText="Star doodle"
          top="8%"
          left="2%"
          animation="float"
          delay="0s" 
          width="320px"
          opacity={1}
        />
        
        <Doodle 
          imageSrc="/assets/doodle2.png?v=2" 
          altText="Cat doodle"
          top="75%" 
          left="10%" 
          animation="floatReverse"
          delay="1s" 
        />

        <Doodle 
          imageSrc="/assets/doodle3.png?v=2" 
          altText="Dino doodle"
          top="25%" 
          left="82%" 
          animation="float"
          delay="0.5s" 
        />
      </main>

      {/* Falling Text Interaction Area (Spanning neatly beneath the header down to bottom) */}
      <div style={{ position: 'absolute', top: '80px', left: '0', width: '100%', height: 'calc(100vh - 80px)', padding: '0 5%', zIndex: 0, pointerEvents: 'none' }}>
        <FallingText
          text={`FRAGMENTS OF TIME SCATTERED STARS WOVEN INTO A DIGITAL QUILT ARCHIVE YOUR SPARKLE AND KEEP THE GLOW`}
          highlightWords={HIGHLIGHT_WORDS}
          highlightClass={styles.highlight}
          trigger="click" /* 改变触发方式为 Click */
          backgroundColor="transparent"
          wireframes={false}
          gravity={0.56}
          fontSize="2.8rem" /* 稍微减小字体避免与本子相互干涉 */
          mouseConstraintStiffness={0.9}
          forceDrop={isStarted} /* 全局点击触发此标记，保证掉落 */
          onTrigger={() => setIsStarted(true)} /* 文字碎裂后触发整体掉落，显示 START */
        />
      </div>
    </div>
  );
};
