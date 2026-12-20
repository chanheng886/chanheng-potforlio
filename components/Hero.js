"use client";

import { useEffect, useRef } from "react"; // hooks for lifecycle + DOM refs
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  const heroRef = useRef(null); // whole hero section
  const portraitRef = useRef(null); // portrait box (both images share this exact box)

  // target = where cursor is, current = what we draw (for smooth glide)
  // x/y drive the spotlight; rx/ry drive the 3D tilt (degrees); z is depth (px).
  const targetRef = useRef({ x: 0.5, y: 0.5, r: 0, rx: 0, ry: 0, z: 0 });
  const currentRef = useRef({ x: 0.5, y: 0.5, r: 0, rx: 0, ry: 0, z: 0 });
  const frameRef = useRef(null); // animation frame id

  useEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;
    if (!hero || !portrait) return;

    // Write CSS variables that the silver mask and the 3D tilt read.
    // --x/--y are relative to the PORTRAIT box so the reveal lines up perfectly.
    const setVars = (pos, radius) => {
      hero.style.setProperty("--x", pos.x.toFixed(4));
      hero.style.setProperty("--y", pos.y.toFixed(4));
      hero.style.setProperty("--r", radius.toFixed(1));
      hero.style.setProperty("--tilt-x", `${pos.rx.toFixed(2)}deg`);
      hero.style.setProperty("--tilt-y", `${pos.ry.toFixed(2)}deg`);
      hero.style.setProperty("--lift", `${pos.z.toFixed(1)}px`);
    };

    // Skip the 3D tilt for people who ask for less motion.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const MAX_TILT = 2.5; // maximum rotation in degrees (deliberately subtle)
    const MAX_LIFT = 18; // maximum depth toward the viewer, in pixels

    // Convert a 0..1 cursor position into a small rotation + depth target.
    const updateTiltFromPoint = (clientX, clientY) => {
      if (reduceMotion) return; // tilt stays at 0
      const rect = hero.getBoundingClientRect();
      // Clamp so positions just outside the edge don't over-rotate.
      const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

      // Cursor right -> tilt around Y; cursor top -> tilt around X.
      targetRef.current.ry = (nx - 0.5) * 2 * MAX_TILT;
      targetRef.current.rx = (0.5 - ny) * 2 * MAX_TILT;

      // The further from the center, the more the portrait comes forward.
      // (Capped at the corners so it never gets too close.)
      const distance = Math.min(1, Math.hypot(nx - 0.5, ny - 0.5) * 2);
      targetRef.current.z = distance * MAX_LIFT;
    };

    // Animation loop (runs every frame)
    const animate = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.08; // small = smoother/slower

      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;
      c.r += (t.r - c.r) * ease;
      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.z += (t.z - c.z) * ease;

      setVars(c, c.r);
      frameRef.current = requestAnimationFrame(animate);
    };

    // Get the actual rendered image bounds (object-fit: contain, object-position: center bottom).
    const getImageRect = () => {
      const rect = portrait.getBoundingClientRect();
      const img = portrait.querySelector("img");
      const naturalW = img?.naturalWidth || rect.width;
      const naturalH = img?.naturalHeight || rect.height;
      const scale = Math.min(rect.width / naturalW, rect.height / naturalH);
      const width = naturalW * scale;
      const height = naturalH * scale;
      const left = rect.left + (rect.width - width) / 2;
      const top = rect.top + (rect.height - height);
      return { rect, left, top, width, height };
    };

    // Convert mouse position to 0..1 inside the portrait box.
    const updateTargetFromPoint = (clientX, clientY, rect) => {
      targetRef.current.x = (clientX - rect.left) / rect.width;
      targetRef.current.y = (clientY - rect.top) / rect.height;
    };

    const isInsideImage = (clientX, clientY, imageRect) =>
      clientX >= imageRect.left &&
      clientX <= imageRect.left + imageRect.width &&
      clientY >= imageRect.top &&
      clientY <= imageRect.top + imageRect.height;

    const onMove = (e) => {
      // The portrait tilts toward the cursor anywhere in the hero.
      updateTiltFromPoint(e.clientX, e.clientY);

      const { rect, ...imageRect } = getImageRect();
      if (!isInsideImage(e.clientX, e.clientY, imageRect)) {
        targetRef.current.r = 0; // hide when not hovering the real image
        return;
      }
      updateTargetFromPoint(e.clientX, e.clientY, rect);
      targetRef.current.r = 220; // show spotlight
    };

    const onLeave = () => {
      targetRef.current.r = 0; // hide spotlight
      targetRef.current.rx = 0; // return the portrait to flat
      targetRef.current.ry = 0;
      targetRef.current.z = 0; // and back to its resting depth
    };

    // Touch support (passive listener below, so scrolling still works)
    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      updateTiltFromPoint(touch.clientX, touch.clientY);

      const { rect, ...imageRect } = getImageRect();
      if (!isInsideImage(touch.clientX, touch.clientY, imageRect)) {
        targetRef.current.r = 0;
        return;
      }
      updateTargetFromPoint(touch.clientX, touch.clientY, rect);
      targetRef.current.r = 220;
    };

    const onTouchEnd = () => {
      targetRef.current.r = 0;
      targetRef.current.rx = 0; // return the portrait to flat
      targetRef.current.ry = 0;
      targetRef.current.z = 0;
    };

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    hero.addEventListener("touchmove", onTouchMove, { passive: true });
    hero.addEventListener("touchend", onTouchEnd);

    setVars(currentRef.current, 0);
    frameRef.current = requestAnimationFrame(animate);

    // Cleanup listeners/animation when component unmounts
    return () => {
      cancelAnimationFrame(frameRef.current);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      hero.removeEventListener("touchmove", onTouchMove);
      hero.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.wordmark} aria-hidden="true">
        CHANHENG
      </div>

      {/* ONE wrapper for both images so they share the exact same box */}
      <div className={styles.portrait} ref={portraitRef}>
        <Image
          className={`${styles.photo} ${styles.normalPhoto}`}
          src="/hero-reveal.png"
          alt="Chanheng"
          fill
          priority
          unoptimized
          sizes="100vw"
        />
        <Image
          className={`${styles.photo} ${styles.silverPhoto}`}
          src="/hero-base.png"
          alt=""
          fill
          aria-hidden="true"
          unoptimized
          sizes="100vw"
        />
      </div>

      <div className={styles.heroText}>
        <p className={styles.role}>Computer Science &amp; Engineering student</p>
        <p className={styles.sub}>
          Aspiring full-stack developer — building things for the web and mobile.
        </p>
      </div>

      <div className={styles.statusCard}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span className={styles.statusLabel}>Open to work</span>
      </div>

      <a className={styles.scrollHint} href="#about">
        <span>Scroll down</span>
        <span className={styles.chevron} aria-hidden="true" />
      </a>
    </section>
  );
}
