"use client"; // needs useState and click handlers, so it runs in the browser

import Image from "next/image"; // Next.js optimized image component
import { useState } from "react"; // state stores which image is currently shown
import type { AchievementImage } from "./achievements"; // the image shape from our data

// Props (inputs) this component expects.
type AchievementGalleryProps = {
  images: AchievementImage[]; // all photos for one achievement
  sizes: string; // helps Next pick a good image size
  photoClassName?: string; // extra classes for the <img> (e.g. the GSAP target)
  className?: string; // extra classes for the root wrapper
  frameClassName?: string; // classes for the image frame (height/aspect/shadow)
  priority?: boolean; // load the first image eagerly (used on the details page)
  showThumbnails?: boolean; // show the small image strip below
  showCounter?: boolean; // show the "1 / 3" label
};

// Small arrow icon shared by both buttons (points left or right).
function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <>
          <path d="M15 6 9 12l6 6" />
        </>
      ) : (
        <>
          <path d="m9 6 6 6-6 6" />
        </>
      )}
    </svg>
  );
}

export default function AchievementGallery({
  images,
  sizes,
  photoClassName = "",
  className = "",
  frameClassName = "h-full w-full",
  priority = false,
  showThumbnails = false,
  showCounter = true,
}: AchievementGalleryProps) {
  const [index, setIndex] = useState(0); // 0-based index of the visible image
  const total = images.length; // how many photos we have
  if (total === 0) return null; // nothing to show

  const current = images[index] ?? images[0]; // safety fallback

  // Move forward/back and wrap around at the ends.
  const go = (direction: 1 | -1) => {
    setIndex((previous) => (previous + direction + total) % total);
  };

  // Shared style for the round arrow buttons.
  const arrowClass =
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8ff00]";

  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      {/* Image frame */}
      <div className={`relative overflow-hidden ${frameClassName}`}>
        {/* The photo. We keep the same element and only change src,
            so GSAP's filter/scale styles survive an image change. */}
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${photoClassName}`}
        />

        {total > 1 && (
          <>
            {/* Left / right buttons */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className={`${arrowClass} left-3`}
            >
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className={`${arrowClass} right-3`}
            >
              <Arrow direction="right" />
            </button>

            {/* "2 / 3" counter */}
            {showCounter && (
              <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                {index + 1} / {total}
              </span>
            )}
          </>
        )}
      </div>

      {/* Optional thumbnail strip (details page) */}
      {showThumbnails && total > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setIndex(imageIndex)}
              aria-label={`Show image ${imageIndex + 1}`}
              aria-current={imageIndex === index}
              className={[
                "relative h-14 w-20 overflow-hidden rounded-[2px] border transition",
                imageIndex === index
                  ? "border-[#c8ff00] opacity-100"
                  : "border-transparent opacity-50 hover:opacity-80",
              ].join(" ")}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
