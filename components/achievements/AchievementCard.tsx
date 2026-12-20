"use client"; // this component runs in the browser (it receives refs/DOM-related props)

import Image from "next/image"; // Next.js optimized image component
import type { CSSProperties, RefObject } from "react"; // TypeScript types for props
import type { AchievementItem } from "./achievements"; // the data shape for one achievement

// Props (inputs) this component expects from its parent.
type AchievementCardProps = {
  item: AchievementItem; // the achievement data (title, image, etc.)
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
        {/* The actual photo */}
        <Image
          src={item.image} // image URL/path from data
          alt={item.alt} // alt text for accessibility
          fill // makes image fill the parent box
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 640px" // helps Next pick a good image size
          className="ach-photo object-cover grayscale brightness-[0.55] transition-[filter,transform] duration-500" // starts gray/dim; GSAP animates this
        />

        {/* A subtle dark gradient on top for mood/readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      {/* Text area under the image */}
      <div className="mt-4 max-w-[34rem]">
        {/* Card title */}
        <h3 className="ach-title font-serif text-2xl leading-tight text-current/95 md:text-3xl">
          {item.title}
        </h3>

        {/* One-sentence description */}
        <p className="ach-desc mt-2 max-w-[32rem] text-sm leading-6 text-current/70 md:text-[15px]">
          {item.description}
        </p>
      </div>
    </article>
  );
}
