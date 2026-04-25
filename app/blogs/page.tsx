import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogHPContent from "@/components/BlogHPContent";

export const metadata = {
  title: "Blogs — Karishma Chhatrapati",
  description: "Reflections on self-discovery, mythic truths, and modern emotions.",
};

export default function BlogsPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <BlogHPContent />
      <Footer />
    </main>
  );
}
