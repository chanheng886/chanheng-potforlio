"use client";

import { useEffect, useState } from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  const [year, setYear] = useState(2026); // safe default for initial render

  useEffect(() => {
    // Update on the client after mount (avoids Next.js prerender Date() issue)
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>
          CH<span className={styles.dot}>.</span>
        </p>

        <p className={styles.copy}>
          &copy; {year} Chanheng. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
