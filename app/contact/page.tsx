import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Contact — Karishma Chhatrapati" };

export default function ContactPage() {
  return (
    <main style={{ backgroundColor: '#FFF9EE' }}>
      <Navbar />
      <div style={{ paddingTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 48px' }}>
          <h1 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '56px', fontWeight: 700, color: '#75452F', marginBottom: '12px' }}>
            Contact Me
          </h1>
          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', color: '#75452F', opacity: 0.7, marginBottom: '48px' }}>
            Let&apos;s start a conversation about your becoming.
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { label: 'Name', type: 'text', placeholder: 'Your name' },
              { label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map((f) => (
              <div key={f.label}>
                <label style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#75452F', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  style={{
                    width: '100%', padding: '12px 16px',
                    border: '1px solid rgba(117,69,47,0.25)',
                    borderRadius: '4px', backgroundColor: 'transparent',
                    fontFamily: 'var(--font-inria)', fontSize: '15px',
                    color: '#272727', outline: 'none',
                  }}
                />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#75452F', display: 'block', marginBottom: '6px' }}>Message</label>
              <textarea
                placeholder="Your message..."
                rows={5}
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid rgba(117,69,47,0.25)',
                  borderRadius: '4px', backgroundColor: 'transparent',
                  fontFamily: 'var(--font-inria)', fontSize: '15px',
                  color: '#272727', outline: 'none', resize: 'vertical',
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                backgroundColor: '#75452F', color: '#FFF9EE',
                fontFamily: 'var(--font-inria)', fontSize: '16px',
                fontWeight: 700, padding: '14px 40px',
                borderRadius: '4px', border: 'none',
                cursor: 'pointer', alignSelf: 'flex-start',
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  );
}
