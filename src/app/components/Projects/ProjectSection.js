"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  ArrowRightOutlined, 
  GithubOutlined, 
  LinkOutlined,
  RocketFilled,
  DeploymentUnitOutlined
} from "@ant-design/icons";
import styles from "./project.module.css";

gsap.registerPlugin(ScrollTrigger);

// DATA PROJECT (Tetep sama)
const PROJECTS = [
  {
    id: "01",
    title: "NEON E-COMMERCE",
    desc: "Platform belanja futuristik dengan pengalaman 3D checkout dan AI recommendation engine.",
    tech: ["Next.js", "Three.js", "Stripe", "Zustand"],
    image: "/images/project1.jpg",
    link: "#", repo: "#"
  },
  {
    id: "02",
    title: "CYBER DASHBOARD",
    desc: "SaaS Analytics Dashboard dengan real-time data visualization dan dark mode extreme.",
    tech: ["React", "D3.js", "Firebase", "Ant Design"],
    image: "/images/project2.jpg",
    link: "#", repo: "#"
  },
  {
    id: "03",
    title: "AI IMAGE GEN",
    desc: "Aplikasi generator gambar berbasis prompt text menggunakan OpenAI API dan Canvas manipulation.",
    tech: ["Next.js 14", "OpenAI", "Tailwind", "Framer"],
    image: "/images/project3.jpg",
    link: "#", repo: "#"
  }
];

export default function ProjectSection() {
  const sectionRef = useRef(null);
  // Ref buat layer background yang mau di-parallax (opsional, karena udh gerak sendiri via CSS)
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Optional: Nambahin efek parallax scroll ke grid biar makin kerasa 3D
      gsap.to(gridRef.current, {
        backgroundPositionY: "200%", // Gerak lebih cepet pas scroll
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom", end: "bottom top", scrub: true
        }
      });

      // CINEMATIC CARD REVEAL (Tetep sama)
      const projects = document.querySelectorAll(`.${styles.projectItem}`);
      projects.forEach((card, i) => {
        gsap.fromTo(card, 
          { y: 150, opacity: 0, scale: 0.8, filter: "blur(10px)" },
          {
            y: 0, opacity: 1, scale: 1, filter: "blur(0px)",
            duration: 1.2, ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 85%" }
          }
        );
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Hover Parallax untuk Gambar (Tetep sama)
  const handleMouseMove = (e, cardIndex) => {
    const card = document.getElementById(`project-card-${cardIndex}`);
    if(!card) return;
    const imgContainer = card.querySelector(`.${styles.imageContainer}`);
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    
    gsap.to(imgContainer, {
      x: (x / rect.width - 0.5) * 15,
      y: (y / rect.height - 0.5) * 15,
      duration: 0.5, ease: "power2.out"
    });
  };

  return (
    <section ref={sectionRef} className={styles.projectSection}>
      
      {/* === V11 MASTERPIECE BACKGROUND: DATA COLLIDER === */}
      <div className={styles.masterpieceBg}>
         {/* Layer 1: Infinite Perspective Grid */}
         <div ref={gridRef} className={styles.bgGridMoving}></div>
         
         {/* Layer 2: Vertical Data Rain (Hujan Matrix Neon) */}
         <div className={styles.bgVerticalRain}></div>

         {/* Layer 3: Horizontal Warp Streaks (Kilatan Kecepatan) */}
         <div className={styles.bgHorizontalStreaks}></div>
         
         {/* Layer 4: Dense Floating Particles (Debu Digital) */}
         <div className={styles.bgParticlesDense}></div>

         {/* Layer 5: Central Energy Pulse (Inti Cahaya) */}
         <div className={styles.bgCentralPulse}></div>

         {/* Vignette Kuat biar fokus ke konten */}
         <div className={styles.bgVignetteStrong}></div>
      </div>
      {/* ================================================= */}

      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.subtitle}>
             <DeploymentUnitOutlined spin /> SYSTEM_NODES // SELECTED WORKS
          </div>
          <h2 className={styles.title}>DIGITAL <span className={styles.hollow}>COLLIDER</span></h2>
        </div>

        {/* Project List */}
        <div className={styles.projectList}>
          {PROJECTS.map((project, index) => (
            <div 
              key={index} id={`project-card-${index}`}
              className={styles.projectItem}
              onMouseMove={(e) => handleMouseMove(e, index)}
            >
              {/* KIRI: PROJECT INFO */}
              <div className={styles.infoCol}>
                 <div className={styles.idNumber}>NODE_{project.id}</div>
                 <h3 className={styles.projectTitle}>{project.title}</h3>
                 <p className={styles.projectDesc}>{project.desc}</p>
                 <div className={styles.techStack}>
                    {project.tech.map((t, i) => (<span key={i} className={styles.techTag}>{t}</span>))}
                 </div>
                 <div className={styles.actions}>
                    <a href={project.link} className={styles.btnPrimary}>
                       DEPLOY LINK <ArrowRightOutlined />
                    </a>
                    <a href={project.repo} className={styles.btnGhost}>
                       <GithubOutlined /> CODEBASE
                    </a>
                 </div>
              </div>

              {/* KANAN: PORTAL FRAME */}
              <div className={styles.imageCol}>
                 <div className={styles.portalFrame}>
                    <div className={styles.frameDecorTop}>
                       <span>LIVE_FEED</span><div className={styles.recDot}></div>
                    </div>
                    <div className={styles.imageContainer}>
                       <img src={project.image} alt={project.title} className={styles.projectImg} 
                            onError={(e) => e.target.style.display='none'} />
                       <div className={styles.imgPlaceholder}>
                          <RocketFilled style={{fontSize: '3rem'}}/>
                       </div>
                       <div className={styles.glassOverlay}></div>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={styles.moreWork}>
           <div className={styles.line}></div>
           <a href="#" className={styles.moreBtn}>ACCESS FULL DATABASE <LinkOutlined /></a>
           <div className={styles.line}></div>
        </div>
      </div>
    </section>
  );
}