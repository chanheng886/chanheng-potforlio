"use client"; // This tells Next.js: run this component in the browser (GSAP needs the browser).

import gsap from "gsap"; // GSAP animation library
import { ScrollTrigger } from "gsap/ScrollTrigger"; // ScrollTrigger plugin for scroll-based animations
import Link from "next/link"; // Next.js link for smooth client-side navigation
import { useLayoutEffect, useRef } from "react"; // React hooks: useRef for DOM references, useLayoutEffect for animation setup
import AchievementCard from "./AchievementCard"; // the reusable card component
import { achievements } from "./achievements"; // our data (text + images)

// Tell GSAP about the ScrollTrigger plugin (must be done once before using it).
gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection() {
  // A ref is like a "pointer" to a real HTML element on the page.
  // We start with null, then React fills it after the component renders.
  const sectionRef = useRef<HTMLDivElement | null>(null); // the whole achievements section
  const pinRef = useRef<HTMLDivElement | null>(null); // the sticky/pinned area
  const trackRef = useRef<HTMLDivElement | null>(null); // the long horizontal track that moves left
  const progressFillRef = useRef<HTMLDivElement | null>(null); // the progress bar fill
  const progressTextRef = useRef<HTMLSpanElement | null>(null); // the "01 / 06" style text

  // We store refs for each card and each image so GSAP can animate them.
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]); // list of card elements
  const imageRefs = useRef<Array<HTMLDivElement | null>>([]); // list of image wrapper elements

  // useLayoutEffect runs after the HTML is on the page, but before the browser paints.
  // This is best for measuring sizes and setting up GSAP so there is no visual "jump".
  useLayoutEffect(() => {
    // If the main elements are missing, stop (safety check).
    if (!sectionRef.current || !pinRef.current || !trackRef.current) return;

    // gsap.context() lets us "scope" all animations to this section.
    // Later we call ctx.revert() to clean everything up (important in React).
    const ctx = gsap.context(() => {
      // Helper: check if we're on a mobile-sized screen.
      const isMobile = () => window.innerWidth < 768;

      // A function that calculates how far the track should move left.
      // We move it by (track width - screen width), so the end of the track lines up with the screen edge.
      const getScrollDistance = () => {
        const track = trackRef.current; // the horizontal track element
        if (!track) return 0; // safety check
        return Math.max(0, track.scrollWidth - window.innerWidth); // never return a negative number
      };

      // 1) HORIZONTAL SCROLL ANIMATION
      // This tween moves the track to the left as the user scrolls down.
      const horizontalTween = gsap.to(trackRef.current, {
        x: () => -getScrollDistance(), // move left by the full scroll distance (negative = left)
        ease: "none", // no easing; scroll position controls it directly
        scrollTrigger: {
          trigger: pinRef.current, // element that triggers/pins the animation
          start: "top top", // start when the pinned area hits the top of the screen
          end: () => `+=${getScrollDistance()}`, // scroll distance equals how far we move horizontally
          pin: true, // pin (stick) the section while this animation runs
          scrub: 1, // smooth link between scroll and animation (1 second catch-up)
          invalidateOnRefresh: true, // recalculate sizes on resize/refresh
          anticipatePin: 1, // helps prevent a small visual jump when pinning starts
          onUpdate: (self) => {
            // self.progress goes from 0 (start) to 1 (end) of this scroll animation.
            const progress = self.progress; // number between 0 and 1

            // Update the progress bar width.
            if (progressFillRef.current) {
              progressFillRef.current.style.width = `${progress * 100}%`; // turn 0-1 into %
            }

            // Update the small progress label (current / total).
            if (progressTextRef.current) {
              const total = achievements.length; // how many achievements we have
              const current = Math.min(
                total,
                Math.max(1, Math.round(progress * (total - 1)) + 1),
              ); // current item number
              progressTextRef.current.textContent = `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`; // e.g. "01 / 06"
            }
          },
        },
      });

      // 2) BACKGROUND + TEXT COLOR FADE (dark green -> light cream)
      // This animates colors while the horizontal scroll is happening.
      gsap.to(pinRef.current, {
        backgroundColor: "#eef0e2", // target background color (light cream)
        color: "#1f2a1c", // target text color (dark green)
        ease: "none", // direct scroll control
        scrollTrigger: {
          trigger: pinRef.current, // same pinned section
          start: "top top", // start at same time as horizontal scroll
          end: () => `+=${getScrollDistance()}`, // same scroll distance
          scrub: true, // follow scroll (true = immediate)
          invalidateOnRefresh: true, // recalculate on resize
        },
      });

      // 3) PARALLAX + COLOR REVEAL FOR EACH CARD
      // Loop through every card and create its own animations.
      cardRefs.current.forEach((card, index) => {
        // Skip if this ref wasn't set for some reason.
        if (!card) return;

        // Get the matching image wrapper and the data for this card.
        const imageWrap = imageRefs.current[index]; // the div around the image
        const item = achievements[index]; // the data object (size, parallax, etc.)
        if (!imageWrap || !item) return; // safety check

        // Find the actual <img> inside the wrapper (Next/Image renders an img).
        const photo = imageWrap.querySelector(".ach-photo"); // the photo element

        // PARALLAX: move the image wrapper a little on the x-axis.
        // Bigger parallax number = moves more. Smaller = moves slower/subtler.
        const distance = isMobile() ? item.parallax * 0.4 : item.parallax; // smaller movement on mobile
        gsap.fromTo(
          imageWrap,
          { x: -distance }, // start slightly left
          {
            x: distance, // end slightly right
            ease: "none", // scroll controls it directly
            scrollTrigger: {
              trigger: card, // animate based on this card's position
              containerAnimation: horizontalTween, // IMPORTANT: because the card moves horizontally
              start: "left right", // when card's left edge enters screen's right edge
              end: "right left", // when card's right edge leaves screen's left edge
              scrub: true, // smooth scroll-linked motion
              invalidateOnRefresh: true, // recalculate on resize
            },
          },
        );

        // COLOR REVEAL: image starts grayscale/dim, becomes colorful at center.
        if (photo) {
          // Animate from gray/dim -> color as it approaches the center.
          gsap.fromTo(
            photo,
            {
              filter: "grayscale(100%) brightness(0.55)", // starting look (gray + dim)
              scale: 0.96, // slightly smaller for a subtle "settle in" effect
            },
            {
              filter: "grayscale(0%) brightness(1)", // full color + normal brightness
              scale: 1, // normal size
              ease: "none", // direct scroll control
              scrollTrigger: {
                trigger: card, // watch this card
                containerAnimation: horizontalTween, // horizontal scroll drives this too
                start: "left 85%", // start revealing before center
                end: "center center", // fully colorful at center
                scrub: true, // follow scroll
                invalidateOnRefresh: true, // recalculate on resize
              },
            },
          );

          // Animate back to gray/dim after it passes the center.
          gsap.fromTo(
            photo,
            { filter: "grayscale(0%) brightness(1)", scale: 1 }, // center state
            {
              filter: "grayscale(100%) brightness(0.55)", // back to gray/dim
              scale: 0.96, // slightly smaller again
              ease: "none", // direct scroll control
              immediateRender: false, // don't apply this immediately on load
              scrollTrigger: {
                trigger: card, // watch this card
                containerAnimation: horizontalTween, // horizontal scroll drives this too
                start: "center center", // start fading out after center
                end: "right 15%", // fully gray when leaving
                scrub: true, // follow scroll
                invalidateOnRefresh: true, // recalculate on resize
              },
            },
          );
        }
      });

      // 4) FADE THE PROGRESS BAR COLOR as background changes (so it stays visible).
      gsap.to(".ach-progress-shell", {
        backgroundColor: "rgba(31,42,28,0.15)", // darker track on light background
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // 5) FINAL SCREEN TEXT REVEAL (simple fade/slide up when it enters view).
      gsap.from(".ach-final-inner > *", {
        y: 40, // start 40px lower
        opacity: 0, // start invisible
        duration: 0.8, // animation time
        stagger: 0.12, // animate children one by one
        ease: "power2.out", // smooth easing
        scrollTrigger: {
          trigger: ".ach-final", // the final screen section
          start: "top 75%", // start when top of final section is near viewport bottom
          once: true, // only play once
        },
      });
    }, sectionRef); // scope all selectors/animations to this section

    // Cleanup function: React calls this when the component unmounts.
    return () => {
      ctx.revert(); // remove all GSAP animations/ScrollTriggers created in this context
    };
  }, []); // empty array = run this setup once when the component mounts

  return (
    // The whole achievements area. ref lets GSAP scope/measure it.
    <section
      ref={sectionRef}
      id="achievements"
      className="relative overflow-clip bg-[#eef0e2]"
      aria-label="Achievements"
    >
      {/* PART 1: INTRO SCREEN */}
      <div className="flex min-h-[78vh] flex-col items-center justify-center bg-[#1f2a1c] px-6 py-24 text-center text-[#eef0e2]">
        {/* Small label above the headline */}
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9d3bc]/75">
          Achievements
        </p>

        {/* Big serif headline */}
        <h2 className="max-w-5xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Milestones &amp; Achievements
        </h2>

        {/* One line of small text */}
        <p className="mt-7 text-sm tracking-[0.18em] text-[#d6deca]/75 sm:text-base">
          Scroll to explore my journey
        </p>

        {/* Small animated arrow that points down */}
        <div
          className="mt-12 flex flex-col items-center gap-3 text-[#c8ff00]"
          aria-hidden="true"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#d6deca]/60">
            Scroll
          </span>
          {/* The bouncing arrow */}
          <svg
            className="ach-bounce h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14" /> {/* vertical line */}
            <path d="m6 13 6 6 6-6" /> {/* arrow head */}
          </svg>
        </div>
      </div>

      {/* PART 2: PINNED HORIZONTAL GALLERY */}
      {/* This wrapper gets pinned by ScrollTrigger while the horizontal animation plays. */}
      <div
        ref={pinRef}
        className="relative min-h-screen overflow-hidden bg-[#1f2a1c] text-[#eef0e2]"
      >
        {/* Top row: section name + progress text */}
        <div className="pointer-events-none absolute left-0 top-0 z-20 flex w-full items-end justify-between px-6 pt-8 sm:px-10 md:px-14 md:pt-10">
          {/* Left label */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-current/60">
              Selected milestones
            </p>
            <p className="mt-2 font-serif text-2xl text-current/90 md:text-3xl">
              The journey so far
            </p>
          </div>

          {/* Right side progress counter */}
          <span
            ref={progressTextRef}
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-current/60"
          >
            01 / 06
          </span>
        </div>

        {/* The horizontal track. It's very wide (about 400vw on desktop, shorter on mobile). */}
        <div
          ref={trackRef}
          className="relative flex h-screen w-[560vw] items-stretch gap-10 px-[8vw] pt-28 sm:w-[480vw] sm:gap-14 md:w-[430vw] md:gap-20 md:px-[6vw] md:pt-32 lg:w-[400vw]"
        >
          {/* Intro card inside the track (sets the mood) */}
          <div className="flex w-[72vw] shrink-0 items-center sm:w-[46vw] md:w-[34vw] lg:w-[28vw]">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#c8ff00]/80">
                2025 — Present
              </p>
              <h3 className="mt-5 font-serif text-4xl leading-[1.02] text-[#f4f6ee] md:text-5xl lg:text-6xl">
                Small steps,
                <br />
                real progress.
              </h3>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#d7decd]/72 md:text-base">
                Every project, class, and challenge taught me something new.
                This is a snapshot of the milestones that shaped my journey.
              </p>
            </div>
          </div>

          {/* Render achievement cards from the data file.
              We insert a quote between card 2 and card 3 for visual rhythm. */}
          {achievements.map((item, index) => (
            <div
              key={item.id}
              className="flex shrink-0 items-center gap-10 md:gap-20"
            >
              {/* Quote block between some cards (after the 2nd and 4th items) */}
              {index === 2 && (
                <blockquote className="flex w-[72vw] shrink-0 items-center justify-center px-4 sm:w-[42vw] md:w-[30vw]">
                  <p className="max-w-md font-serif text-3xl leading-tight text-[#eef0e2]/85 md:text-4xl lg:text-5xl">
                    “It doesn&apos;t matter where you start,
                    <span className="text-[#c8ff00]">
                      {" "}
                      it&apos;s how you progress
                    </span>{" "}
                    from there.”
                  </p>
                </blockquote>
              )}

              {/* Another small quote before the last card */}
              {index === 5 && (
                <blockquote className="flex w-[62vw] shrink-0 items-center justify-center px-4 sm:w-[34vw] md:w-[24vw]">
                  <p className="max-w-xs font-serif text-2xl leading-tight text-[#eef0e2]/75 md:text-3xl">
                    “Still learning.
                    <span className="text-[#c8ff00]"> Still building.</span>”
                  </p>
                </blockquote>
              )}

              {/* The achievement card component */}
              <AchievementCard
                item={item} // pass the data for this card
                // Store the card DOM element in our refs array so GSAP can animate it.
                cardRef={
                  {
                    get current() {
                      return cardRefs.current[index] ?? null; // read the stored element
                    },
                    set current(el) {
                      cardRefs.current[index] = el; // save the element
                    },
                  } as React.RefObject<HTMLDivElement | null>
                }
                // Store the image wrapper DOM element in our refs array for parallax.
                imageRef={
                  {
                    get current() {
                      return imageRefs.current[index] ?? null; // read the stored element
                    },
                    set current(el) {
                      imageRefs.current[index] = el; // save the element
                    },
                  } as React.RefObject<HTMLDivElement | null>
                }
              />
            </div>
          ))}

          {/* End spacer so the last card can breathe before unpinning */}
          <div className="w-[16vw] shrink-0 sm:w-[10vw]" aria-hidden="true" />
        </div>

        {/* Bottom progress bar */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-20 w-full px-6 pb-7 sm:px-10 md:px-14 md:pb-9">
          {/* Label row above the bar */}
          <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.28em] text-current/55">
            <span>Scroll to explore</span>
            <span>Journey</span>
          </div>

          {/* The bar track (background) */}
          <div className="ach-progress-shell h-[3px] w-full overflow-hidden rounded-full bg-[#eef0e2]/20">
            {/* The bar fill (width changes as we scroll) */}
            <div
              ref={progressFillRef}
              className="h-full w-0 rounded-full bg-[#c8ff00]"
              style={{ width: "0%" }} // start at 0%
            />
          </div>
        </div>

        {/* Soft edge fades so cards "enter/exit" nicely */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#1f2a1c]/35 to-transparent md:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#1f2a1c]/35 to-transparent md:w-20" />
      </div>

      {/* PART 3: FINAL SCREEN (shows after the pinned gallery unpins) */}
      <div className="ach-final flex min-h-[72vh] items-center justify-center bg-[#eef0e2] px-6 py-24 text-[#1f2a1c]">
        <div className="ach-final-inner mx-auto max-w-4xl text-center">
          {/* Small label */}
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1f2a1c]/55">
            The next chapter
          </p>

          {/* Big final headline */}
          <h3 className="font-serif text-6xl leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            WHAT&apos;S NEXT?
          </h3>

          {/* Short supporting line */}
          <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-[#1f2a1c]/72 md:text-lg">
            I&apos;m ready for the next challenge, the next team, and the next
            thing to build.
          </p>

          {/* Neon green CTA button */}
          <Link
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-[#c8ff00] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#1a1f14] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#d6ff3a]"
          >
            Contact me
          </Link>
        </div>
      </div>

      {/* A tiny bit of component-scoped CSS for the bounce animation (simple and clear). */}
      <style jsx>{`
        /* Make the arrow bounce up and down */
        .ach-bounce {
          animation: ach-bounce 1.6s ease-in-out infinite; /* run forever */
        }

        /* Keyframes describe the movement */
        @keyframes ach-bounce {
          0%,
          100% {
            transform: translateY(0); /* start/end position */
            opacity: 0.55; /* slightly faded */
          }
          50% {
            transform: translateY(8px); /* move down */
            opacity: 1; /* fully visible */
          }
        }
      `}</style>
    </section>
  );
}
