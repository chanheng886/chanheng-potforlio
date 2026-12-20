import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Shared chrome for every page under /achievements.
// The home page renders Navbar/Footer itself, so this only wraps this route.
export default function AchievementsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
