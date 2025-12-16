"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Button, Row, Col } from "antd";
import { ArrowRightOutlined, DownloadOutlined, SyncOutlined, ExperimentOutlined } from "@ant-design/icons";
import styles from "./hero.module.css";

// Karakter acak buat efek decoding
const CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/CYBERPUNK";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef = useRef(null);
  const subTitleRef = useRef(null);
  const spotlightRef = useRef(null);
  
  // State
  const [displayText, setDisplayText] = useState("INITIALIZING...");
  const [isFlipped, setIsFlipped] = useState(false);
  const finalText = "CREATIVE FRONTEND DEVELOPER";

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.5 }); // Nunggu intro selesai

    // 1. Text Reveal
    tl.fromTo(titleRef.current, 
      { y: 100, opacity: 0, rotateX: -20 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, ease: "power3.out" }
    )
    // 2. Card Pop Up
    .fromTo(cardRef.current,
      { scale: 0.8, opacity: 0, y: 50 },
      { scale: 1, opacity: 1, y: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.8"
    );

    // 3. Text Scramble Logic
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => 
        finalText.split("").map((letter, index) => {
            if (index < iteration) return finalText[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          }).join("")
      );
      if (iteration >= finalText.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // --- INTERACTIVE SYSTEM (Tilt & Spotlight) ---
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Normalize -1 to 1
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;

    // 1. Gerakin Card (Tilt)
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateY: x * 15, // Horizontal tilt
        rotateX: -y * 15, // Vertical tilt
        duration: 0.5,
        ease: "power2.out"
      });
    }

    // 2. Gerakin Spotlight Background (Biar lebih hidup)
    if (spotlightRef.current) {
      gsap.to(spotlightRef.current, {
        x: x * 50, // Spotlight gerak dikit berlawanan arah
        y: y * 50,
        duration: 1.5,
        ease: "power2.out"
      });
    }
  };

  const handleMouseLeave = () => {
    // Reset Card Position
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateY: 0, rotateX: 0, duration: 0.5, ease: "power2.out"
      });
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className={styles.heroSection}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* --- BACKGROUND LAYERS (UPGRADED) --- */}
      <div className={styles.ambientGlow}></div>
      <div ref={spotlightRef} className={styles.interactiveSpotlight}></div>
      <div className={styles.gridFloor}></div>
      <div className={styles.horizonGlow}></div>
      
      {/* Floating Code Symbols */}
      <div className={`${styles.floatSym} ${styles.sym1}`}>{`{ }`}</div>
      <div className={`${styles.floatSym} ${styles.sym2}`}>{`< />`}</div>
      <div className={`${styles.floatSym} ${styles.sym3}`}>;</div>

      <div className={styles.container}>
        <Row align="middle" gutter={[50, 50]}>
          
          {/* KOLOM KIRI: CONTENT */}
          <Col xs={24} md={13}>
            <div className={styles.textWrapper}>
              
              {/* Badge dengan Glitch Effect */}
              <div className={styles.badgeWrapper}>
                <div className={styles.badge}>
                  <span className={styles.statusDot}></span> AVAILABLE FOR FREELANCE
                </div>
              </div>
              
              <h1 ref={titleRef} className={styles.heroTitle}>
                LIONEL<br />
                {/* Hover effect di CSS buat ngisi warna */}
                <span className={styles.hollowText} data-text="LIAUW">LIAUW</span>
              </h1>

              <p ref={subTitleRef} className={styles.heroSubtitle}>
                <span className={styles.codePrefix}>{`> `}</span>
                {displayText}
                <span className={styles.cursorBlink}>_</span>
              </p>

              <div className={styles.btnGroup}>
                <Button type="primary" size="large" className={styles.primaryBtn} icon={<ArrowRightOutlined />}>
                  VIEW WORK
                </Button>
                <Button size="large" className={styles.ghostBtn} icon={<DownloadOutlined />}>
                  GET CV
                </Button>
              </div>
            </div>
          </Col>

          {/* KOLOM KANAN: SUPER FLIP CARD */}
          <Col xs={24} md={11}>
            <div className={styles.cardScene}>
              {/* Tilt Wrapper */}
              <div ref={cardRef} className={styles.cardTilt}>
                
                {/* Flip Wrapper */}
                <div 
                  className={`${styles.cardInner} ${isFlipped ? styles.flipped : ""}`}
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  
                  {/* === FRONT FACE === */}
                  <div className={styles.cardFaceFront}>
                    <div className={styles.imageBox}>
                        <img src="Foto1.jpeg" alt="Lionel 1" className={styles.photoImg} 
                             onError={(e) => e.target.style.display='none'} />
                 
                        
                        {/* Glass Shine Effect */}
                        <div className={styles.glassShine}></div>
                    </div>
                    
                    {/* HUD UI Elements */}
                    <div className={styles.hudTop}>
                      <span>SYS.ONLINE</span>
                      <ExperimentOutlined />
                    </div>
                    <div className={styles.hudBottom}>
                      <div className={styles.idBadge}>ID: 2025-DEV</div>
                      <SyncOutlined spin className={styles.spinIcon} />
                    </div>
                  </div>

                  {/* === BACK FACE === */}
                  <div className={styles.cardFaceBack}>
                     <div className={styles.imageBox}>
                        <img src="foto2.jpeg" alt="Lionel 2" className={styles.photoImg}
                             onError={(e) => e.target.style.display='none'} />
                       
                    </div>
                    
                    {/* HUD UI Back */}
                    <div className={styles.hudTop}>
                      <span>MODE: CREATIVE</span>
                    </div>
                    <div className={styles.hudBottom}>
                      <div className={styles.statBar}>
                        <div className={styles.statFill}></div>
                      </div>
                      <span>100% READY</span>
                    </div>
                  </div>

                </div>
              </div>
              
              {/* Click Hint */}
              <div className={styles.hintText}>
                <SyncOutlined /> TAP CARD TO FLIP
              </div>
            </div>
          </Col>
        </Row>
      </div>
      
      {/* Scroll Indicator */}
      <div className={styles.scrollDown}>
        <span>SCROLL TO EXPLORE</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}