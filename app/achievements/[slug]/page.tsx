import type { Metadata } from "next"; // type for generateMetadata's return value
import { Suspense } from "react"; // keeps the URL-specific content out of the shared App Shell
import Link from "next/link"; // client-side navigation
import { notFound } from "next/navigation"; // renders the 404 page for unknown slugs
import AchievementGallery from "@/components/achievements/AchievementGallery"; // image carousel
import {
  achievements,
  getAchievementBySlug,
} from "@/components/achievements/achievements"; // our data + lookup helper

// Props shape for this route. In this Next version params is a Promise.
type AchievementPageProps = {
  params: Promise<{ slug: string }>;
};

// Pre-render one page per achievement at build time.
// Note: this does NOT let us await params outside Suspense. params is URL data,
// so it must be read inside a Suspense boundary for instant navigations.
export function generateStaticParams() {
  return achievements.map((item) => ({ slug: item.slug }));
}

// Per-page <title> and description.
export async function generateMetadata({
  params,
}: AchievementPageProps): Promise<Metadata> {
  const { slug } = await params; // params is a promise in this Next version
  const item = getAchievementBySlug(slug);
  if (!item) return { title: "Achievement not found" };

  return {
    title: `${item.title} · Chanheng`,
    description: item.description,
  };
}

export default function AchievementPage({ params }: AchievementPageProps) {
  // Don't await params here: that read belongs to one URL and would tie the
  // shared App Shell to it. Pass the promise into a suspended child instead.
  return (
    <Suspense fallback={<AchievementFallback />}>
      <AchievementContent params={params} />
    </Suspense>
  );
}

async function AchievementContent({ params }: AchievementPageProps) {
  const { slug } = await params; // unwrap the dynamic segment
  const item = getAchievementBySlug(slug);
  if (!item) notFound(); // unknown slug -> 404 page

  const index = achievements.findIndex((entry) => entry.slug === item.slug);
  const next = achievements[(index + 1) % achievements.length]; // wraps to the first
  const number = String(index + 1).padStart(2, "0");
  const total = String(achievements.length).padStart(2, "0");

  return (
    <main className="min-h-screen bg-[#eef0e2] text-[#1f2a1c]">
      {/* Extra top padding clears the fixed navbar. */}
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 sm:px-10 sm:pt-32">
        {/* Top bar: back link + position in the list */}
        <header className="flex items-center justify-between gap-4 border-b border-[#1f2a1c]/10 pb-6">
          <Link
            href="/#achievements"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1f2a1c]/70 transition hover:text-[#1f2a1c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f2a1c]"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-1"
            >
              ←
            </span>
            All achievements
          </Link>

          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1f2a1c]/45">
            {number} / {total}
          </span>
        </header>

        {/* Main content: gallery on the left, story on the right */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Image carousel with thumbnails */}
          <div>
            <AchievementGallery
              images={item.images}
              sizes="(max-width: 1024px) 100vw, 60vw"
              frameClassName="aspect-[16/11] w-full rounded-[3px] bg-[#0f140d] shadow-[0_30px_80px_rgba(31,42,28,0.25)]"
              priority
              showThumbnails
            />
            <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[#1f2a1c]/45">
              Use the arrows to browse the photos
            </p>
          </div>

          {/* Details column */}
          <div className="flex flex-col">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#1f2a1c]/55">
              {item.caption}
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              {item.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#1f2a1c]/70">
              {item.description}
            </p>

            {/* Progress */}
            <div className="mt-9">
              <div className="flex items-baseline justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.24em]">
                <span className="text-[#1f2a1c]/55">Progress</span>
                <span>
                  {item.status} · {item.progress}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={item.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${item.title} progress`}
                className="mt-3 h-[6px] w-full overflow-hidden rounded-full bg-[#1f2a1c]/12"
              >
                <div
                  className="h-full rounded-full bg-[#1f2a1c]"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>

            {/* Quick facts */}
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#1f2a1c]/10 py-6 text-sm">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1f2a1c]/45">
                  Period
                </dt>
                <dd className="mt-1.5 text-[#1f2a1c]/85">{item.period}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1f2a1c]/45">
                  Location
                </dt>
                <dd className="mt-1.5 text-[#1f2a1c]/85">{item.location}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1f2a1c]/45">
                  Status
                </dt>
                <dd className="mt-1.5 text-[#1f2a1c]/85">{item.status}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1f2a1c]/45">
                  Photos
                </dt>
                <dd className="mt-1.5 text-[#1f2a1c]/85">
                  {item.images.length} in this entry
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Story + highlights + skills */}
        <div className="mt-16 grid gap-12 border-t border-[#1f2a1c]/10 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              The story
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-[#1f2a1c]/70">
              {item.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {/* Highlights */}
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#1f2a1c]/55">
                Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-[15px] leading-6 text-[#1f2a1c]/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f2a1c]"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#1f2a1c]/55">
                Skills practiced
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[#1f2a1c]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1f2a1c]/75"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Next achievement */}
        <nav className="mt-20 border-t border-[#1f2a1c]/10 pt-8">
          <Link
            href={`/achievements/${next.slug}`}
            className="group flex flex-col gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f2a1c]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#1f2a1c]/45">
              Next achievement
            </span>
            <span className="flex items-center justify-between gap-6">
              <span className="font-serif text-2xl leading-tight transition group-hover:text-[#1f2a1c]/70 md:text-3xl">
                {next.title}
              </span>
              <span
                aria-hidden="true"
                className="text-xl transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}

// Shown while the URL-specific content streams in. It mirrors the real layout
// (top bar, gallery frame, details column) so the swap doesn't shift the page.
function AchievementFallback() {
  return (
    <main
      className="min-h-screen bg-[#eef0e2] text-[#1f2a1c]"
      aria-busy="true"
      aria-label="Loading achievement"
    >
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 sm:px-10 sm:pt-32">
        <div className="flex items-center justify-between gap-4 border-b border-[#1f2a1c]/10 pb-6">
          <div className="h-3 w-36 animate-pulse rounded-full bg-[#1f2a1c]/10" />
          <div className="h-3 w-14 animate-pulse rounded-full bg-[#1f2a1c]/10" />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="aspect-[16/11] w-full animate-pulse rounded-[3px] bg-[#1f2a1c]/8" />
            <div className="mt-4 h-3 w-48 animate-pulse rounded-full bg-[#1f2a1c]/10" />
          </div>

          <div className="flex flex-col">
            <div className="h-3 w-24 animate-pulse rounded-full bg-[#1f2a1c]/10" />
            <div className="mt-4 h-12 w-full animate-pulse rounded-[3px] bg-[#1f2a1c]/10" />
            <div className="mt-3 h-12 w-3/4 animate-pulse rounded-[3px] bg-[#1f2a1c]/10" />
            <div className="mt-5 h-4 w-full animate-pulse rounded-full bg-[#1f2a1c]/8" />
            <div className="mt-2 h-4 w-5/6 animate-pulse rounded-full bg-[#1f2a1c]/8" />
            <div className="mt-9 h-[6px] w-full animate-pulse rounded-full bg-[#1f2a1c]/10" />
          </div>
        </div>
      </div>
    </main>
  );
}
