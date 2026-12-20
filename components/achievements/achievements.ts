// This file holds the data for the Achievements section.
// Keeping data separate makes it easy to edit text/images without touching layout code.

export type AchievementImage = {
  src: string; // image path from /public (or a remote URL)
  alt: string; // accessible text describing the image
};

export type AchievementItem = {
  id: number; // unique number for React list keys
  slug: string; // URL segment for the details page (/achievements/[slug])
  caption: string; // small uppercase line above the image (place + year)
  title: string; // main title for the card
  description: string; // one-sentence description under the title
  images: AchievementImage[]; // competition photos, browsed with the left/right buttons
  size: "small" | "medium" | "large"; // controls how wide/tall the card image is
  align: "top" | "middle" | "bottom"; // controls vertical position in the gallery
  parallax: number; // how much the image "drifts" (smaller = slower parallax)
  rotation: number; // small tilt angle in degrees for an artistic look
  period: string; // when it happened
  location: string; // where it happened
  status: string; // short label such as "Completed" or "In progress"
  progress: number; // 0-100, shown as a bar on the details page
  details: string[]; // longer story, one paragraph per entry
  highlights: string[]; // key moments / results
  skills: string[]; // tools and skills practiced
};

// Edit this array to change the cards shown in the horizontal gallery.
export const achievements: AchievementItem[] = [
  {
    id: 1,
    slug: "hackathon-project",
    caption: "Phnom Penh - 2026",
    title: "Youth Mobile App Competition For GenZ",
    description:
      "Built a full-stack mobile abd web application for travellers for bus booking",
    images: [
      {
        src: "/com_01_06.png",
        alt: "",
      },
      {
        src: "/com_01_09.png",
        alt: "",
      },
      {
        src: "/com_01_08.png",
        alt: "",
      },
      {
        src: "/com_01_11.png",
        alt: "",
      },
      {
        src: "/com_01_10.png",
        alt: "",
      },
      {
        src: "/com_01_07.png",
        alt: "",
      },

      {
        src: "/com_01_03.png",
        alt: "Team collaborating during a hackathon",
      },
      {
        src: "/com_01_04.png",
        alt: "Open workspace with desks and computers",
      },
      {
        src: "/com_01_02.png",
        alt: "Team discussing ideas around a table",
      },
      {
        src: "/com_01_01.png",
        alt: "",
      },
    ],
    size: "large",
    align: "middle",
    parallax: 40, // large image moves a bit more
    rotation: -2, // slight tilt left
    period: "2024",
    location: "Phnom Penh, Cambodia",
    status: "Completed",
    progress: 100,
    details: [
      "Our team had 48 hours to go from an empty repository to a working prototype. I handled the interface: sketching the screens, building them, and wiring them to the backend my teammates wrote.",
      "On the final morning we rehearsed the pitch, trimmed the demo to its strongest three minutes, and presented to the judges. Their feedback pushed me to think about the product, not just the code.",
    ],
    highlights: [
      "Shipped a working prototype in 48 hours",
      "Collaborated across front end and back end",
      "Presented the demo to a panel of judges",
    ],
    skills: [
      "Find Business requirement, problem & solution",
      "Teamwork",
      "Analysts & design Database",
      "Prototype UX/UI",
      "Back-end design",
      "Front-end design",
    ],
  },
  {
    id: 2,
    slug: "full-stack-mobile-app",
    caption: "Personal Project • 2026",
    title: "PShop Solar",
    description:
      "Creating a full-stack website using Spring-boot & NextJS for manage products and to serve customers",
    images: [
      {
        src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80",
        alt: "Mobile app on a phone screen",
      },
      {
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
        alt: "Code editor showing application source code",
      },
      {
        src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
        alt: "Programming code on a computer screen",
      },
    ],
    size: "medium",
    align: "top",
    parallax: 20, // medium image moves slower
    rotation: 2,
    period: "2025",
    location: "Personal project",
    status: "Completed",
    progress: 100,
    details: [
      "I wanted to understand what it takes to ship a real product end to end, so I built a Flutter app backed by a Spring Boot API. The app covers authentication, data syncing, and offline-friendly screens.",
      "Working across two stacks taught me how much the small decisions matter: API shape, error states, and how quickly a screen responds on a slow connection.",
    ],
    highlights: [
      "Built the Flutter client and Spring Boot backend",
      "Designed the REST API and database schema",
      "Practiced auth, error handling, and offline states",
    ],
    skills: ["Flutter", "Spring Boot", "REST APIs", "Databases"],
  },
  {
    id: 3,
    slug: "scholarship-course",
    caption: "Learning • 2025",
    title: "Scholarship / Course Completed",
    description:
      "Finished a focused course and earned a certificate that strengthened my fundamentals.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80",
        alt: "Students celebrating a learning achievement",
      },
      {
        src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1400&q=80",
        alt: "Notebook and study materials on a desk",
      },
      {
        src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
        alt: "Person studying with a laptop",
      },
    ],
    size: "small",
    align: "bottom",
    parallax: 10, // small image moves the slowest (parallax effect)
    rotation: -1,
    period: "2025",
    location: "Online course",
    status: "Completed",
    progress: 100,
    details: [
      "A focused course that filled the gaps in my fundamentals: data structures, algorithms, and writing code I could explain to someone else.",
      "Finishing it gave me a certificate, but the bigger win was a habit of studying deliberately instead of only when a deadline forced me to.",
    ],
    highlights: [
      "Completed the full course and final project",
      "Strengthened core computer science fundamentals",
      "Earned a certificate of completion",
    ],
    skills: ["Data structures", "Algorithms", "Problem solving"],
  },
  {
    id: 4,
    slug: "coding-competition",
    caption: "Competition • 2024",
    title: "Coding Competition",
    description:
      "Solved challenging problems under time pressure and learned to think faster and clearer.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
        alt: "Laptop with code on the screen",
      },
      {
        src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80",
        alt: "Developer writing code in a dark room",
      },
      {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
        alt: "Person focused on a laptop during a coding session",
      },
    ],
    size: "medium",
    align: "middle",
    parallax: 22,
    rotation: 1,
    period: "2024",
    location: "Phnom Penh, Cambodia",
    status: "Completed",
    progress: 100,
    details: [
      "A timed contest where the scoreboard moves fast and the pressure is the real opponent. I worked through problems in order of confidence and learned when to abandon an approach.",
      "The most useful lesson was process: read carefully, write a small test, and keep the solution simple enough to debug at 2 a.m.",
    ],
    highlights: [
      "Solved problems under a strict time limit",
      "Practiced debugging under pressure",
      "Compared approaches with other competitors",
    ],
    skills: ["Algorithms", "Debugging", "Time management"],
  },
  {
    id: 5,
    slug: "portfolio-website",
    caption: "Team Project • 2026",
    title: "Portfolio Website Launched",
    description:
      "Designed and launched a team portfolio website to showcase our work and skills.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5c?auto=format&fit=crop&w=1400&q=80",
        alt: "Website design on a screen",
      },
      {
        src: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?auto=format&fit=crop&w=1400&q=80",
        alt: "Developer workspace with a laptop and notes",
      },
      {
        src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1400&q=80",
        alt: "Laptop on a desk displaying a website",
      },
    ],
    size: "large",
    align: "top",
    parallax: 38,
    rotation: -2,
    period: "2026",
    location: "Team project",
    status: "Completed",
    progress: 100,
    details: [
      "Our team designed and shipped this portfolio site together: layout, motion, content, and the small details that make it feel alive. I focused on the scroll experience and the animation system.",
      "It was my first time treating a website as a product with real users, not just an assignment. We reviewed each other's work constantly and iterated until it felt right.",
    ],
    highlights: [
      "Designed and launched the site as a team",
      "Built scroll-driven animations with GSAP",
      "Iterated based on peer review",
    ],
    skills: ["Next.js", "GSAP", "UI design", "Collaboration"],
  },
  {
    id: 6,
    slug: "build-something-bigger",
    caption: "Next Goal • 2026",
    title: "Build Something Bigger",
    description:
      "My next goal is to ship a polished product that helps real people and grows my skills.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
        alt: "Developer workspace with laptop",
      },
      {
        src: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1400&q=80",
        alt: "Laptop showing code on a desk",
      },
      {
        src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
        alt: "Team working together on laptops",
      },
    ],
    size: "small",
    align: "bottom",
    parallax: 12,
    rotation: 2,
    period: "2026",
    location: "Ongoing",
    status: "In progress",
    progress: 20,
    details: [
      "The next milestone is still being written. I want to ship a polished product that solves a real problem, with real users and a real feedback loop.",
      "For now I'm focusing on depth: better systems thinking, cleaner architecture, and finishing what I start. Progress is measured in shipped work, not ideas.",
    ],
    highlights: [
      "Goal: ship a product real people use",
      "Focus on architecture and systems thinking",
      "Keep learning in public",
    ],
    skills: ["Product thinking", "System design", "Shipping"],
  },
];

// Small helper so the details page can look an achievement up by its URL slug.
export function getAchievementBySlug(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
