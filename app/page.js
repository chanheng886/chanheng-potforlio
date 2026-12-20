import ZoomStory from "@/components/ZoomStory";
import Statement from "@/components/Statement";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import AchievementsSection from "@/components/achievements/AchievementsSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top">
      <Navbar />
      <ZoomStory />
      <Statement />
      <About />
      <Projects />
      <Technologies />
      <AchievementsSection />
      <Contact />
      <Footer />
    </main>
  );
}
