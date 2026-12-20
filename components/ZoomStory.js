"use client"; // runs in the browser: needs scroll, refs and DOM

import { useEffect, useRef } from "react"; // effect for the loop, refs for DOM pointers
import Hero from "./Hero"; // the existing hero
import styles from "./ZoomStory.module.css"; // wrapper/stage/card styles

// Text for the two marquee rows, and three copies so the rows always fill the screen.
const ROW_ONE = "[BUILDING THINGS FOR THE WEB]";
const ROW_TWO = "[A PROJECT I WILL REMEMBER FOREVER]";
const COPIES = [0, 1, 2];

export default function ZoomStory() {
  const wrapperRef = useRef(null); // the tall 300vh runway
  const stageRef = useRef(null); // the sticky screen
  const cardRef = useRef(null); // the shrinking hero card

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!wrapper || !stage || !card) return; // safety check

    // Respect the user's motion preference: keep the hero static.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0; // requestAnimationFrame id
    let target = 0; // progress from scroll position
    let smoothed = 0; // progress we draw (lerped)
    let locked = false; // last known lock state
    let navDark = false; // last known navbar color state

    // 0 at the start of the wrapper, 1 at the end.
    const readScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const wrapperTop = window.scrollY + rect.top;
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      const raw = (window.scrollY - wrapperTop) / scrollable;
      return Math.min(1, Math.max(0, raw)); // clamp 0 → 1
    };

    // Runs once per frame.
    const tick = () => {
      target = readScroll();
      smoothed += (target - smoothed) * 0.1; // lerp smoothing
      if (Math.abs(target - smoothed) < 0.0001) smoothed = target; // snap tiny values

      stage.style.setProperty("--p", smoothed.toFixed(4)); // CSS reads --p

      // Lock the card (disable mouse events) only when the value flips.
      const shouldLock = smoothed > 0.02;
      if (shouldLock !== locked) {
        locked = shouldLock;
        card.dataset.locked = String(locked); // writes data-locked="true"/"false"
      }

      // Switch the navbar to light text once the dark scene takes over.
      const shouldBeDark = smoothed > 0.25;
      if (shouldBeDark !== navDark) {
        navDark = shouldBeDark;
        document.documentElement.dataset.navDark = String(navDark);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame); // cleanup on unmount
      delete document.documentElement.dataset.navDark;
    };
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div className={styles.stage} ref={stageRef}>
        {/* Everything in here exits together at the end. */}
        <div className={styles.content}>
          {/* Behind everything: fades from page background to dark olive. */}
          <div className={styles.darkLayer} aria-hidden="true" />

          {/* Marquee: two rows of text behind the card, moving from --p. */}
          <div className={styles.marquee} aria-hidden="true">
            <div className={`${styles.marqueeRow} ${styles.marqueeRow1}`}>
              {COPIES.map((i) => (
                <span key={i}>{ROW_ONE}</span>
              ))}
            </div>
            <div className={`${styles.marqueeRow} ${styles.marqueeRow2}`}>
              {COPIES.map((i) => (
                <span key={i}>{ROW_TWO}</span>
              ))}
            </div>
          </div>

          {/* The card: your hero, scaled by CSS using --p. */}
          <div className={styles.card} ref={cardRef}>
            <Hero />
            {/* Above the hero: gray cover so the card interior looks flat gray. */}
            <div className={styles.cardGray} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
