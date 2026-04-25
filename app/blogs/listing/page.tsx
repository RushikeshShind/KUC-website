import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogListingContent from "@/components/BlogListingContent";

export const metadata = {
  title: "All Blogs — Karishma Chhatrapati",
};

export default function BlogListingPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <BlogListingContent />
      <Footer />
    </main>
  );
}
