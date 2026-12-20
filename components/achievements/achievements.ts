// This file holds the data for the Achievements section.
// Keeping data separate makes it easy to edit text/images without touching layout code.

export type AchievementItem = {
  id: number; // unique number for React list keys
  caption: string; // small uppercase line above the image (place + year)
  title: string; // main title for the card
  description: string; // one-sentence description under the title
  image: string; // image path from /public (or a remote URL)
  alt: string; // accessible text describing the image
  size: "small" | "medium" | "large"; // controls how wide/tall the card image is
  align: "top" | "middle" | "bottom"; // controls vertical position in the gallery
  parallax: number; // how much the image "drifts" (smaller = slower parallax)
  rotation: number; // small tilt angle in degrees for an artistic look
};

// Edit this array to change the cards shown in the horizontal gallery.
export const achievements: AchievementItem[] = [
  {
    id: 1,
    caption: "Phnom Penh • 2024",
    title: "Hackathon Project",
    description:
      "Built a working prototype in 48 hours with a small team and pitched it to judges.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    alt: "Team collaborating during a hackathon",
    size: "large",
    align: "middle",
    parallax: 40, // large image moves a bit more
    rotation: -2, // slight tilt left
  },
  {
    id: 2,
    caption: "Personal Project • 2025",
    title: "Full-Stack Mobile App",
    description:
      "Created a Flutter app with a Spring Boot backend to practice real product development.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    alt: "Mobile app on a phone screen",
    size: "medium",
    align: "top",
    parallax: 20, // medium image moves slower
    rotation: 2,
  },
  {
    id: 3,
    caption: "Learning • 2025",
    title: "Scholarship / Course Completed",
    description:
      "Finished a focused course and earned a certificate that strengthened my fundamentals.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    alt: "Students celebrating learning achievement",
    size: "small",
    align: "bottom",
    parallax: 10, // small image moves the slowest (parallax effect)
    rotation: -1,
  },
  {
    id: 4,
    caption: "Competition • 2024",
    title: "Coding Competition",
    description:
      "Solved challenging problems under time pressure and learned to think faster and clearer.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    alt: "Laptop with code on the screen",
    size: "medium",
    align: "middle",
    parallax: 22,
    rotation: 1,
  },
  {
    id: 5,
    caption: "Team Project • 2026",
    title: "Portfolio Website Launched",
    description:
      "Designed and launched a team portfolio website to showcase our work and skills.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5c?auto=format&fit=crop&w=1200&q=80",
    alt: "Website design on a screen",
    size: "large",
    align: "top",
    parallax: 38,
    rotation: -2,
  },
  {
    id: 6,
    caption: "Next Goal • 2026",
    title: "Build Something Bigger",
    description:
      "My next goal is to ship a polished product that helps real people and grows my skills.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    alt: "Developer workspace with laptop",
    size: "small",
    align: "bottom",
    parallax: 12,
    rotation: 2,
  },
];
