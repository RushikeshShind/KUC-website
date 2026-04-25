import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProgramHighlights from "@/components/ProgramHighlights";
import AboutSection from "@/components/AboutSection";
import LatestBlogs from "@/components/LatestBlogs";
import PodcastsSection from "@/components/PodcastsSection";
import FeaturedBooks from "@/components/FeaturedBooks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <Hero />
      <ProgramHighlights />
      <AboutSection />
      <LatestBlogs />
      <PodcastsSection />
      <FeaturedBooks />
      <Footer />
    </main>
  );
}
