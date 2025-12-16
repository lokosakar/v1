"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./cursor.module.css";

export default function CustomCursor() {
  const cursorRef = useRef(null); // Titik kecil
  const followerRef = useRef(null); // Lingkaran besar (follower)

  useEffect(() => {
    // Cek dulu, kalau device touch screen, gak usah jalanin logicnya biar hemat resource
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }

    // Pindahin kursor & follower
    const moveCursor = (e) => {
      // Gerakin titik utama (langsung/cepet)
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      // Gerakin follower (agak lambat biar smooth)
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5, // Lebih delay biar kerasa 'flow'-nya
        ease: "power2.out",
      });
    };

    // Efek pas Klik (Mengecil dikit biar kerasa 'click')
    const onMouseDown = () => {
      gsap.to([cursorRef.current, followerRef.current], {
        scale: 0.8,
        duration: 0.1,
      });
    };

    const onMouseUp = () => {
      gsap.to([cursorRef.current, followerRef.current], {
        scale: 1,
        duration: 0.1,
      });
    };

    // Efek pas Hover Link/Button (Membesar)
    const onHoverStart = (e) => {
      if (e.target.tagName === "A" || e.target.tagName === "BUTTON" || e.target.closest('a') || e.target.closest('button')) {
        gsap.to(followerRef.current, {
          scale: 2.5, // Jadi gede banget
          backgroundColor: "rgba(255, 255, 255, 0.1)", // Jadi agak transparan
          mixBlendMode: "difference",
          duration: 0.3,
        });
        gsap.to(cursorRef.current, {
          scale: 0, // Titik tengah ilang biar fokus ke lingkaran
          duration: 0.3,
        });
      }
    };

    const onHoverEnd = (e) => {
      if (e.target.tagName === "A" || e.target.tagName === "BUTTON" || e.target.closest('a') || e.target.closest('button')) {
        gsap.to(followerRef.current, {
          scale: 1,
          backgroundColor: "transparent",
          duration: 0.3,
        });
        gsap.to(cursorRef.current, {
          scale: 1,
          duration: 0.3,
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    
    // Nambahin event listener buat hover logic secara global
    window.addEventListener("mouseover", onHoverStart);
    window.addEventListener("mouseout", onHoverEnd);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onHoverStart);
      window.removeEventListener("mouseout", onHoverEnd);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className={styles.cursorDot}></div>
      <div ref={followerRef} className={styles.cursorFollower}></div>
    </>
  );
}