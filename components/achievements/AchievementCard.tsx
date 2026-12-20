"use client"; // this component runs in the browser (it receives refs/DOM-related props)

import Link from "next/link"; // client-side navigation to the details page
import type { CSSProperties, RefObject } from "react"; // TypeScript types for props
import type { AchievementItem } from "./achievements"; // the data shape for one achievement
import AchievementGallery from "./AchievementGallery"; // image carousel with left/right buttons

// Props (inputs) this component expects from its parent.
type AchievementCardProps = {
  item: AchievementItem; // the achievement data (title, images, etc.)
  cardRef: RefObject<HTMLDivElement | null>; // ref to the whole card (used for color reveal)
  imageRef: RefObject<HTMLDivElement | null>; // ref to the image wrapper (used for parallax)
};

// Small helper: turn the size name into Tailwind width/height classes.
// This makes it easy to mix small/medium/large cards in the same row.
function sizeClasses(size: AchievementItem["size"]) {
  if (size === "small") {
    // small card: narrower image
    return "w-[62vw] sm:w-[280px] md:w-[300px] lg:w-[320px]";
  }
  if (size === "medium") {
    // medium card: middle size
    return "w-[74vw] sm:w-[360px] md:w-[420px] lg:w-[460px]";
  }
  // large card: widest image
  return "w-[84vw] sm:w-[460px] md:w-[560px] lg:w-[640px]";
}

// Small helper: choose image height based on card size.
function imageHeightClasses(size: AchievementItem["size"]) {
  if (size === "small") {
    // shorter image
    return "h-[220px] sm:h-[260px] md:h-[300px]";
  }
  if (size === "medium") {
    // medium height
    return "h-[280px] sm:h-[340px] md:h-[400px]";
  }
  // tallest image
  return "h-[340px] sm:h-[420px] md:h-[520px]";
}

// Small helper: vertical placement inside the gallery row.
function alignClasses(align: AchievementItem["align"]) {
  if (align === "top") {
    // push card toward the top
    return "self-start mt-4 md:mt-8";
  }
  if (align === "middle") {
    // center vertically
    return "self-center mt-16 md:mt-20";
  }
  // push card toward the bottom
  return "self-end mb-4 md:mb-8 mt-28 md:mt-40";
}

export default function AchievementCard({
  item,
  cardRef,
  imageRef,
}: AchievementCardProps) {
  // Inline style for the small rotation (Tailwind rotate is possible too,
  // but inline keeps the exact angle from the data file).
  const cardStyle: CSSProperties = {
    transform: `rotate(${item.rotation}deg)`, // rotate a little for an artistic scattered look
  };

  const detailsHref = `/achievements/${item.slug}`; // where this card navigates

  return (
    // The whole card. ref is used by GSAP to watch when this card enters the center.
    <article
      ref={cardRef}
      style={cardStyle}
      className={[
        "achievement-card shrink-0", // prevent shrinking so horizontal track stays wide
        alignClasses(item.align), // vertical position (top/middle/bottom)
        sizeClasses(item.size), // card width based on size
      ].join(" ")}
    >
      {/* Tiny caption above the image (place + year) */}
      <p className="ach-caption mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-current/65">
        {item.caption}
      </p>

      {/* Image frame. We animate this wrapper for parallax (not the whole card). */}
      <div
        ref={imageRef}
        className={[
          "ach-image-wrap relative overflow-hidden rounded-[2px] bg-[#0f140d]", // frame styling
          imageHeightClasses(item.size), // image height based on size
          "shadow-[0_20px_60px_rgba(0,0,0,0.28)]", // soft shadow for depth
        ].join(" ")}
      >
        {/* Photo carousel: left/right buttons switch between competition images */}
        <AchievementGallery
          images={item.images}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 640px"
          className="h-full"
          // This class is the target GSAP animates for the grayscale reveal.
          photoClassName="ach-photo grayscale brightness-[0.55] transition-[filter,transform] duration-500"
        />

        {/* Stretched link: clicking anywhere on the photo opens the details page.
            It sits below the carousel buttons (z-10) so they stay clickable. */}
        <Link
          href={detailsHref}
          aria-label={`View details for ${item.title}`}
          className="absolute inset-0 z-[5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#c8ff00]"
        />

        {/* A subtle dark gradient on top for mood/readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      {/* Text area under the image */}
      <div className="mt-4 max-w-[34rem]">
        {/* Card title (links to the details page too) */}
        <h3 className="ach-title font-serif text-2xl leading-tight text-current/95 md:text-3xl">
          <Link
            href={detailsHref}
            className="transition hover:text-[#c8ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
          >
            {item.title}
          </Link>
        </h3>

        {/* One-sentence description */}
        <p className="ach-desc mt-2 max-w-[32rem] text-sm leading-6 text-current/70 md:text-[15px]">
          {item.description}
        </p>

        {/* Explicit link so the action is obvious (not just the photo) */}
        <Link
          href={detailsHref}
          className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-current/70 transition hover:text-[#c8ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
        >
          View details
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
