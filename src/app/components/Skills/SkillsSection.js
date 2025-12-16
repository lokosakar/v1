"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  CodeOutlined, 
  DatabaseOutlined, 
  ToolOutlined, 
  AntDesignOutlined,
  Html5Filled,
  SafetyCertificateFilled,
  GlobalOutlined,
  CloudServerOutlined,
  DeploymentUnitOutlined
} from "@ant-design/icons";
import styles from "./skills.module.css";

gsap.registerPlugin(ScrollTrigger);

// --- DEFINISI ICON ---
const ThunderboltIcon = () => (
  <svg width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24"><path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"></path></svg>
);
const CubeIcon = () => (
  <svg width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l-9.5 5.5v11L12 24l9.5-5.5v-11L12 2zm0 2.8l7 4V10L12 14.2 5 10V8.8l7-4zM5.8 19v-6.8l5.4 3.2v6.8L5.8 19zm12.4 0l-5.4 3.2v-6.8l5.4-3.2v6.8z"></path></svg>
);

// Update Data Dikit biar makin sangar
const SKILL_DATA = [
  { name: "NEXT.JS 14", icon: <CodeOutlined />, category: "CORE ARCHITECT", level: "98%" },
  { name: "REACT ", icon: <DeploymentUnitOutlined />, category: "CORE LIB", level: "95%" },
  { name: "GSAP ULTRA", icon: <ThunderboltIcon />, category: "HIGH-END MOTION", level: "90%" },
  { name: "THREE.JS/WEBGL", icon: <CubeIcon />, category: "3D IMMERSION", level: "30%" },
  { name: "ANT DESIGN PRO", icon: <AntDesignOutlined />, category: "ENTERPRISE UI", level: "95%" },
  { name: "MODERN CSS", icon: <Html5Filled />, category: "STYLING ENGINE", level: "95%" },
  { name: "NODE MICROSERVICES", icon: <DatabaseOutlined />, category: "BACKEND OPS", level: "85%" },
  { name: "Java script", icon: <SafetyCertificateFilled />, category: "TYPE SAFETY", level: "90%" },
  { name: "CLOUD/DEVOPS", icon: <CloudServerOutlined />, category: "INFRASTRUCTURE", level: "75%" },
  { name: "SQL", icon: <GlobalOutlined />, category: "DATA LAYER", level: "90%" },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const wallRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Animasi Masuk yang lebih eksplosif
    const cards = sectionRef.current.querySelectorAll(`.${styles.skillCard}`);
    
    if (cards.length > 0) {
      gsap.fromTo(cards, 
        { z: -800, opacity: 0, scale: 0.5 }, 
        { 
          z: 0, opacity: 1, scale: 1,
          duration: 1, 
          stagger: { amount: 0.8, grid: [2, 5], from: "center" }, // Muncul ledakan dari tengah
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    }

    // Background rotation pelan biar dinamis
    gsap.to(bgRef.current, {
      rotation: 360,
      duration: 120,
      repeat: -1,
      ease: "none"
    });
  }, []);

  const handleMouseMove = (e) => {
    if (!wallRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const xPct = (clientX / innerWidth - 0.5) * 2;
    const yPct = (clientY / innerHeight - 0.5) * 2;

    // 3D Tilt yang lebih responsif
    gsap.to(wallRef.current, {
      rotateY: xPct * 10,
      rotateX: -yPct * 10,
      duration: 0.8,
      ease: "power3.out"
    });

    const cards = document.getElementsByClassName(styles.skillCard);
    for(const card of cards) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${clientY - rect.top}px`);
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className={styles.skillsSection}
      onMouseMove={handleMouseMove}
    >
      {/* === V5 ULTRA BACKGROUND SYSTEM === */}
      <div className={styles.bgContainer}>
        {/* Ref buat rotasi */}
        <div ref={bgRef} className={styles.rotatingBg}>
           {/* Layer 1: Volumetric God Rays */}
           <div className={styles.godRays}></div>
           {/* Layer 2: Dense Particle Flow */}
           <div className={styles.particleFlow}></div>
        </div>
         {/* Layer 3: Plasma Fog (Static biar gak pusing) */}
        <div className={styles.plasmaFog}></div>
         {/* Layer 4: Strong Vignette */}
        <div className={styles.vignetteUltra}></div>
      </div>

      {/* HUD OVERLAY (Tetep dipertahanin biar techy) */}
      <div className={styles.hudOverlay}>
        <div className={styles.hudTopLeft}>
          <span>CORE_REACTOR.V5</span>
          <span>ENERGY: MAX</span>
          <div className={styles.hudLine}></div>
        </div>
      </div>

      <div className={styles.header}>
        <div className={styles.badgeWrapper}>
           <div className={styles.badgeGlow}></div>
           <div className={styles.badge}>// QUANTUM ARSENAL</div>
        </div>
        <h2 className={styles.title}>SKILL CAPABILITY</h2>
      </div>

      <div className={styles.scene}>
        <div ref={wallRef} className={styles.wall}>
          {SKILL_DATA.map((skill, index) => (
            <div key={index} className={styles.skillCard}>
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                   <div className={styles.catBadge}>{skill.category}</div>
                   <div className={styles.techBarMini}>
                     <div className={styles.fillMini} style={{width: skill.level}}></div>
                   </div>
                </div>

                <div className={styles.mainInfo}>
                   <div className={styles.iconGlitch}>{skill.icon}</div>
                   <h3 className={styles.name}>{skill.name}</h3>
                </div>
                <div className={styles.levelNum}>{skill.level} POWER</div>
              </div>
              {/* Flashlight Glow */}
              <div className={styles.borderGlow}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}