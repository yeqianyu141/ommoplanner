import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './MediaGallery.module.css';
import GridDistortion from '../GridDistortion/GridDistortion';

const STICKERS = [
  "丁当素材_02.png", "丁当素材_04.png", "丁当素材_16.png", 
  "丁当素材_19.png", "丁当素材_23.png", "丁当素材_26.png", 
  "丁当素材_28.png", "丁当素材_40.png", "丁当素材_43.png", 
  "丁当素材_48.png", "丁当素材_49.png", "丁当素材_50.png"
];

export const MediaGallery: React.FC = () => {
    const delta = useRef({ x: 0, y: 0 });
    const oldPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        if ((window as any).InertiaPlugin) {
            gsap.registerPlugin((window as any).InertiaPlugin);
        }

        let isFirstMove = true;
        const handleMouseMove = (e: MouseEvent) => {
            if (isFirstMove) {
                oldPos.current.x = e.clientX;
                oldPos.current.y = e.clientY;
                isFirstMove = false;
                return;
            }
            delta.current.x = e.clientX - oldPos.current.x;
            delta.current.y = e.clientY - oldPos.current.y;
            oldPos.current.x = e.clientX;
            oldPos.current.y = e.clientY;
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        const image = e.currentTarget.querySelector('img');
        if (!image) return;

        gsap.killTweensOf(image);
        const tl = gsap.timeline();
        tl.timeScale(1.2);
        
        tl.to(image, {
           inertia: {
                x: { velocity: delta.current.x * 30, end: 0 },
                y: { velocity: delta.current.y * 30, end: 0 },
            },
        });
        tl.fromTo(image, {
            rotate: 0
        }, {
            duration: 0.4,
            rotate: (Math.random() - 0.5) * 30,
            yoyo: true, 
            repeat: 1,
            ease: 'power1.inOut'
        }, '<');
    };

    return (
        <section id="months" className={styles.mwgEffect}>
            {/* The user specifically wanted this exact markup structure enclosing GridDistortion */}
            <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
              <GridDistortion
                imageSrc="/assets/background2.png"
                grid={25}
                mouse={0.1}
                strength={0.15}
                relaxation={0.9}
                className="custom-class"
              />
            </div>
            
            <div className={styles.bookOverlay}></div>

            <div className={styles.medias}>
                {STICKERS.map((filename, i) => (
                    <div 
                        key={i} 
                        className={styles.media} 
                        onMouseEnter={handleMouseEnter}
                    >
                        <img src={`/assets/stickers/${filename}`} alt="Sticker" />
                    </div>
                ))}
            </div>
        </section>
    );
};
