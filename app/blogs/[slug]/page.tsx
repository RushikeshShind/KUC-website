import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogPostContent from "@/components/BlogPostContent";

export default function BlogPostPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <BlogPostContent />
      <Footer />
    </main>
  );
}
