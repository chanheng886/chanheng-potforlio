"use client"; // This component runs in the browser because Lenis needs window/DOM.

import { useEffect } from "react"; // useEffect runs after the component mounts in the browser.
import Lenis from "lenis"; // Lenis library for smooth scrolling.
import gsap from "gsap"; // GSAP ticker is used to drive Lenis every frame.
import { ScrollTrigger } from "gsap/ScrollTrigger"; // ScrollTrigger needs scroll updates from Lenis.

// Register ScrollTrigger once so GSAP knows about it.
gsap.registerPlugin(ScrollTrigger);

// This component renders nothing; it only sets up smooth scrolling globally.
export default function SmoothScroll() {
  useEffect(() => {
    // Create one Lenis instance for the whole page.
    const lenis = new Lenis({
      duration: 1.1, // controls how smooth the scroll feels
      smoothWheel: true, // smooth mouse wheel scrolling
    });

    // Tell ScrollTrigger to update when Lenis scrolls (keeps them in sync).
    lenis.on("scroll", ScrollTrigger.update);

    // This function runs on every GSAP frame.
    const onTick = (time: number) => {
      // GSAP gives seconds, but Lenis expects milliseconds.
      lenis.raf(time * 1000);
    };

    // Add our tick function to GSAP's ticker (frame loop).
    gsap.ticker.add(onTick);

    // Disable lag smoothing so scroll/animation stay tightly synced.
    gsap.ticker.lagSmoothing(0);

    // Cleanup when this component unmounts.
    return () => {
      gsap.ticker.remove(onTick); // stop frame updates
      lenis.destroy(); // remove Lenis listeners
    };
  }, []); // run once on mount

  // No visible UI.
  return null;
}
