import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PodcastsContent from "@/components/PodcastsContent";

export const metadata = {
  title: "Podcasts — Karishma Chhatrapati",
};

export default function PodcastsPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <PodcastsContent />
      <Footer />
    </main>
  );
}
