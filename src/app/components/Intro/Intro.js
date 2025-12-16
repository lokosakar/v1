"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./intro.module.css";

export default function Intro({ onComplete }) {
  const containerRef = useRef(null);
  const nameWrapperRef = useRef(null);
  const nameTextRef = useRef(null);
  const jobTextRef = useRef(null);
  const counterRef = useRef(null);
  const curtainTopRef = useRef(null);
  const curtainBottomRef = useRef(null);
  const flashRef = useRef(null);
  const shapesRef = useRef(null);

  const [count, setCount] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) containerRef.current.style.display = "none";
        onComplete();
      },
    });

    // --- PHASE 1: LOADING & SHAPES APPEAR ---
    const counterObj = { val: 0 };
    tl.to(counterObj, {
      val: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        setCount(Math.floor(counterObj.val));
      },
    })
    // Shapes muncul pelan bareng loading
    .to(shapesRef.current, { opacity: 1, duration: 1.5 }, 0)
    
    // --- PHASE 2: TEXT REVEAL (MASKING) ---
    .to(nameWrapperRef.current, { y: 0, duration: 0.1 })
    .fromTo(nameTextRef.current, 
      { y: "110%" }, 
      { y: "0%", duration: 1.2, ease: "power4.out" },
      "-=1.2" // Mulai sebelum loading kelar
    )
    .fromTo(jobTextRef.current,
      { y: "110%" },
      { y: "0%", duration: 1, ease: "power3.out" },
      "-=0.9"
    )
    
    // --- PHASE 3: HOLD ---
    .to({}, { duration: 0.5 }) 

    // --- PHASE 4: EXIT SEQUENCE ---
    // Text turun sembunyi
    .to([nameTextRef.current, jobTextRef.current], {
      y: "-110%", 
      duration: 0.8,
      ease: "power3.in",
      stagger: 0.1
    })
    // Counter ilang
    .to(counterRef.current, { opacity: 0, duration: 0.5 }, "-=0.8")
    // Shapes membesar & ilang (Explode effect pelan)
    .to(shapesRef.current, { 
      opacity: 0, 
      scale: 1.2, 
      duration: 0.8 
    }, "-=0.8")

    // --- PHASE 5: FLASH & CURTAIN OPEN ---
    .to(flashRef.current, { opacity: 1, duration: 0.05, ease: "none" })
    .to(flashRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" })
    
    .to(curtainTopRef.current, {
      height: "0%",
      duration: 1.5,
      ease: "expo.inOut" 
    }, "-=0.4")
    .to(curtainBottomRef.current, {
      height: "0%",
      duration: 1.5,
      ease: "expo.inOut"
    }, "<");

  }, [onComplete]);

  return (
    <div ref={containerRef} className={styles.introContainer}>
      {/* 1. Flash Putih */}
      <div ref={flashRef} className={styles.flashOverlay}></div>

      {/* 2. Tirai Hitam */}
      <div ref={curtainTopRef} className={styles.curtainTop}></div>
      <div ref={curtainBottomRef} className={styles.curtainBottom}></div>

      {/* 3. Shapes Background (Hologram) */}
      <div ref={shapesRef} className={styles.shapesContainer}>
        {/* Kotak Besar */}
        <div className={`${styles.shape} ${styles.box1}`}></div>
        {/* Kotak Kecil */}
        <div className={`${styles.shape} ${styles.box2}`}></div>
        {/* Lingkaran */}
        <div className={`${styles.shape} ${styles.circle}`}></div>
        {/* Segitiga */}
        <div className={`${styles.shape} ${styles.triangle1}`}></div> 
      </div>

      {/* 4. Text Content (Masked) */}
      <div className={styles.centerContent}>
        <div ref={nameWrapperRef} className={styles.maskWrapper}>
          <h1 ref={nameTextRef} className={styles.nameText}>
            LIONEL LIAUW
          </h1>
        </div>
        
        <div className={styles.maskWrapper}>
          <p ref={jobTextRef} className={styles.jobText}>
            CREATIVE FRONTEND DEVELOPER
          </p>
        </div>
      </div>

      {/* 5. Loading Counter (Pojok Kanan Bawah) */}
      <div ref={counterRef} className={styles.counterWrapper}>
        <div className={styles.loadingBar}></div>
        <div className={styles.counterText}>
            <span className={styles.counterNum}>{count}</span>
            <span className={styles.counterSymbol}>%</span>
        </div>
      </div>
    </div>
  );
}