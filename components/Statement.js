"use client"; // needs the browser for IntersectionObserver

import { useEffect, useRef } from "react";
import styles from "./Statement.module.css";

// The headline, word by word. `accent: true` makes a word lime serif.
const words = [
  { text: "BUILDING" },
  { text: "FAST,", accent: true },
  { text: "CLEAN" },
  { text: "APPS." },
  { text: "FROM" },
  { text: "IDEA" },
  { text: "TO" },
  { text: "LAUNCH.", accent: true },
  { text: "DEFINING" },
  { text: "MY" },
  { text: "OWN", accent: true },
  { text: "PATH", accent: true },
  { text: "IN" },
  { text: "TECH." },
];

export default function Statement() {
  const headlineRef = useRef(null); // points to the <h2>

  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline) return;

    // Watches whether the headline is on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            headline.classList.add(styles.show); // start the word animation
            observer.unobserve(headline); // only once
          }
        });
      },
      { threshold: 0.25 } // fire when 25% of it is visible
    );

    observer.observe(headline);

    return () => observer.disconnect(); // cleanup on unmount
  }, []);

  return (
    <section className={styles.statement} aria-label="Statement">
      <div className={styles.inner}>
        {/* Small laurel badge above the headline. */}
        <div className={styles.badge} aria-hidden="true">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* left branch */}
            <path d="M22 50C12 42 8 29 13 16" />
            <path d="M18 42c-6-1-9-5-9-10 5-1 9 3 10 8" />
            <path d="M15 32c-6-1-8-6-7-11 5 0 8 4 9 9" />
            <path d="M14 22c-5-2-6-7-4-12 5 1 7 6 7 11" />
            {/* right branch */}
            <path d="M42 50c10-8 14-21 9-34" />
            <path d="M46 42c6-1 9-5 9-10-5-1-9 3-10 8" />
            <path d="M49 32c6-1 8-6 7-11-5 0-8 4-9 9" />
            <path d="M50 22c5-2 6-7 4-12-5 1-7 6-7 11" />
            {/* star in the middle */}
            <path
              d="M32 24l2.4 6 6.4.5-4.9 4.2 1.6 6.2L32 37.5 26.5 41l1.6-6.2-4.9-4.2 6.4-.5z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </div>

        {/* Big headline. The ref lets the observer watch it. */}
        <h2 ref={headlineRef} className={styles.headline}>
          {words.map((word, index) => (
            <span
              key={index}
              className={`${styles.word} ${word.accent ? styles.accent : ""}`}
              style={{ transitionDelay: `${index * 55}ms` }}
            >
              {word.text}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
