"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  ThunderboltFilled, 
  EnvironmentFilled, 
  SmileFilled, 
  CodeFilled
} from "@ant-design/icons";
import styles from "./about.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const orbsRef = useRef(null);
  
  // Scramble Text State
  const [bioText, setBioText] = useState("Initializing bio data...");
  const fullBio = "I craft digital experiences that merge logic with futuristic aesthetics. Not just a coder, but an architect of the web.";

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // --- 1. BACKGROUND ANIMATIONS ---
      
      // A. Infinite Marquee (Teks Jalan)
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 25, // Kecepatan jalan pelan
        repeat: -1,
      });

      // B. Floating Orbs (Bola cahaya gerak random pelan)
      gsap.to(orbsRef.current.children, {
        y: "random(-50, 50)",
        x: "random(-50, 50)",
        scale: "random(0.8, 1.2)",
        duration: "random(5, 10)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 1
      });


      // --- 2. CONTENT ANIMATIONS (ScrollTrigger) ---

      // A. Grid Reveal Stagger
      gsap.fromTo(".bento-card", 
        { y: 50, opacity: 0, scale: 0.95 },
        { 
          y: 0, opacity: 1, scale: 1, 
          duration: 0.6, 
          stagger: 0.08, // Muncul cepet bergantian
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      // B. Text Scramble Effect
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        once: true, // Cuma jalan sekali biar gak annoying
        onEnter: () => {
          let iter = 0;
          const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$/";
          const interval = setInterval(() => {
            setBioText(fullBio.split("").map((letter, index) => {
              if(index < iter) return fullBio[index];
              return chars[Math.floor(Math.random() * chars.length)];
            }).join(""));
            
            if(iter >= fullBio.length) clearInterval(interval);
            iter += 1/2; 
          }, 20);
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.aboutSection}>
      
      {/* === NEW: BACKGROUND LAYERS (BERANI & RAME) === */}
      <div className={styles.bgLayers}>
         {/* Layer 1: Circuit Pattern */}
         <div className={styles.circuitPattern}></div>
         
         {/* Layer 2: Ambient Orbs (Cahaya Neon) */}
         <div ref={orbsRef} className={styles.ambientOrbs}>
            <div className={styles.orb1}></div>
            <div className={styles.orb2}></div>
         </div>

         {/* Layer 3: Infinite Marquee Text */}
         <div className={styles.marqueeWrapper}>
           <div ref={marqueeRef} className={styles.marqueeText}>
             DEVELOPER • DESIGNER • FUTURIST • ARCHITECT • CREATOR • LIONEL LIAUW • 
             DEVELOPER • DESIGNER • FUTURIST • ARCHITECT • CREATOR • LIONEL LIAUW •
           </div>
         </div>
      </div>
      {/* ============================================= */}


      <div className={styles.container}>
        {/* HEADER KECIL */}
        <div className={styles.headerSpacer}></div>

        {/* --- BENTO GRID LAYOUT (Sama kayak V3) --- */}
        <div className={styles.bentoGrid}>
          
          {/* 1. PHOTO CARD */}
          <div className={`${styles.card} ${styles.photoCard} bento-card`}>
            <div className={styles.photoInner}>
                <img src="/images/photo1.jpg" alt="Profile" className={styles.profileImg} 
                     onError={(e) => e.target.style.display='none'}/>
                <div className={styles.photoOverlay}></div>
                <div className={styles.scanLine}></div>
            </div>
            <div className={styles.photoTag}>
              <span className={styles.tagDot}></span> SYSTEM: ONLINE
            </div>
          </div>

          {/* 2. BIO CARD */}
          <div className={`${styles.card} ${styles.bioCard} bento-card`}>
            <div className={styles.cardHeader}>
              <CodeFilled className={styles.icon} />
              <span>IDENTITY.LOG</span>
            </div>
            <p className={styles.bioText}>
              {bioText}
            </p>
          </div>

          {/* 3. MAP CARD */}
          <div className={`${styles.card} ${styles.mapCard} bento-card`}>
            <div className={styles.mapBg}></div>
            <div className={styles.locationPin}>
              <div className={styles.pulseRing}></div>
              <div className={styles.pulseCore}></div>
            </div>
            <div className={styles.locationText}>
              <EnvironmentFilled /> BASE_HQ: JKT
            </div>
          </div>

          {/* 4. STATS CARD */}
          <div className={`${styles.card} ${styles.statsCard} bento-card`}>
             {/* Kita simplify stats nya biar muat di grid baru */}
             <div className={styles.singleStat}>
                <h3>3+ YRS</h3>
                <p>EXPERIENCE</p>
             </div>
             <div className={styles.statDivider}></div>
             <div className={styles.singleStat}>
                <h3>15+</h3>
                <p>PROJECTS</p>
             </div>
          </div>

          {/* 5. TECH CARD (Orbit) */}
          <div className={`${styles.card} ${styles.techCard} bento-card`}>
            <div className={styles.orbitContainer}>
               <div className={styles.coreCircle}><ThunderboltFilled /></div>
               <div className={styles.orbitRing}>
                 <div className={`${styles.planet} ${styles.p1}`}>JS</div>
                 <div className={`${styles.planet} ${styles.p2}`}>TS</div>
                 <div className={`${styles.planet} ${styles.p3}`}>R</div>
               </div>
            </div>
             <div className={styles.techLabel}>STACK CORE</div>
          </div>

          {/* 6. CONNECT CARD */}
          <div className={`${styles.card} ${styles.connectCard} bento-card`}>
            <div className={styles.connectContent}>
               <SmileFilled className={styles.smileIcon} />
               <span>INITIATE<br/>COLLAB</span>
            </div>
            <div className={styles.arrowIcon}>↗</div>
          </div>

        </div>
      </div>
    </section>
  );
}