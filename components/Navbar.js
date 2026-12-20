"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); // true after page scrolls a bit
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu open/close
  const [active, setActive] = useState(""); // current section id

  const pathname = usePathname(); // current route, e.g. "/" or "/achievements/hackathon-project"
  const isHome = pathname === "/"; // the sections below only exist on the home page

  // On the home page keep the plain "#about" anchors.
  // On other pages (like an achievement detail) prefix with "/" so the link
  // navigates home and then scrolls to the section.
  const sectionHref = (id) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20); // add background/shadow after scrolling down
    };

    onScroll(); // run once on load
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll); // cleanup
  }, []);

  useEffect(() => {
    // Watch which section is currently in view
    const ids = ["about", "projects", "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id); // mark that section as active
          }
        });
      },
      {
        rootMargin: "-30% 0px -45% 0px", // focus on middle of viewport
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect(); // cleanup
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <a className={styles.logo} href={sectionHref("top")} onClick={() => setActive("")}>
        CH<span className={styles.dot}>.</span>
      </a>

      <nav
        id="main-nav"
        className={`${styles.links} ${menuOpen ? styles.linksOpen : ""}`}
        aria-label="Main"
      >
        <a
          className={`${styles.link} ${active === "about" ? styles.active : ""}`}
          href={sectionHref("about")}
          onClick={() => setMenuOpen(false)}
        >
          About
        </a>
        <a
          className={`${styles.link} ${active === "projects" ? styles.active : ""}`}
          href={sectionHref("projects")}
          onClick={() => setMenuOpen(false)}
        >
          Projects
        </a>
        <a
          className={`${styles.link} ${active === "contact" ? styles.active : ""}`}
          href={sectionHref("contact")}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
      </nav>

      <div className={styles.actions}>
        <a className={styles.contactBtn} href={sectionHref("contact")}>
          Contact
        </a>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
        </button>
      </div>
    </header>
  );
}
