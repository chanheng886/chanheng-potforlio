"use client";

import { useEffect, useRef } from "react";
import styles from "./Reveal.module.css";

export default function Reveal({ children }) {
  const ref = useRef(null); // points to the wrapper element

  useEffect(() => {
    const element = ref.current; // the actual DOM element
    if (!element) return; // safety check

    // Watch when the element enters the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // entry.isIntersecting = true when element is visible
          if (entry.isIntersecting) {
            element.classList.add(styles.show); // add CSS class to fade it in
            observer.unobserve(element); // stop watching (animate only once)
          }
        });
      },
      { threshold: 0.15 } // trigger when about 15% of the element is visible
    );

    observer.observe(element); // start watching

    // Cleanup: stop observer if component is removed
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.reveal}>
      {children}
    </div>
  );
}
