import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BooksContent from "@/components/BooksContent";

export const metadata = { title: "Books — Karishma Chhatrapati" };

export default function BooksPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <BooksContent />
      </div>
      <Footer />
    </main>
  );
}
