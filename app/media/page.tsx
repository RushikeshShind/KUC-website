import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MediaContent from "@/components/MediaContent";

export const metadata = {
  title: "Media & Events — Karishma Chhatrapati",
  description: "Workshops, speaking engagements, and media coverage featuring Karishma Chhatrapati."
};

export default function MediaPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <MediaContent />
      </div>
      <Footer />
    </main>
  );
}
