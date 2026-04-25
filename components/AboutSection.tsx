'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section style={{ backgroundColor: '#FFFFFF', paddingBottom: '0', width: '100%', overflow: 'hidden' }}>

      {/* Top text constrained to center viewport with pure white background */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingTop: '80px', paddingBottom: '60px', paddingLeft: '24px', paddingRight: '24px' }}>
        {/* Main heading */}
        <h2
          style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: 'clamp(36px, 4.5vw, 62px)',
            fontWeight: 400,
            lineHeight: '1.26',
            letterSpacing: '-0.03em',
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '24px',
          }}
        >
          More Than a Program—It&apos;s a Partnership
        </h2>

        {/* Top text */}
        <p
          style={{
            fontFamily: 'var(--font-roboto), Arial, sans-serif',
            fontSize: '16px',
            fontWeight: 400,
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '0',
            opacity: 0.85,
          }}
        >
          Through words, I help you find the emotional meaning beneath the myth—and the myth living within you.
        </p>
      </div>

      {/* Full-width image spanning securely edge to edge */}
      <div style={{ position: 'relative', width: '100%', height: '650px' }}>
        <Image
          src="/images/about-bg.png"
          alt="About Karishma"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          priority
        />

        {/* Text overlay card container */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none', // Allows resizing unaffected
        }}>

          <div style={{ width: '100%', maxWidth: '1280px', padding: '0 64px', position: 'relative', height: '100%', pointerEvents: 'auto' }}>
            {/* The sharp-edged overlay card fixed to the left bound */}
            <div
              style={{
                position: 'absolute',
                left: '64px', // Same as container padding
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: '#FFF9EE',
                padding: '64px 60px',
                width: '100%',
                maxWidth: '520px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.15)'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-inria), Georgia, serif',
                  fontSize: '24px',
                  fontWeight: 400,
                  color: '#75452F',
                  lineHeight: '1.4',
                  marginBottom: '8px',
                }}
              >
                Karishma helps you <br />
                explore the inner world through
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-inria), Georgia, serif',
                  fontSize: '44px',
                  fontWeight: 700,
                  color: '#75452F',
                  lineHeight: '1.15',
                  marginBottom: '32px',
                }}
              >
                stories, symbols,<br />
                and soul-work.
              </p>

              {/* Exact CTA Styling */}
              <Link href="/about" style={{ textDecoration: 'none' }}>
                <button
                  style={{
                    backgroundColor: '#75452F',
                    color: '#FFF9EE',
                    fontFamily: 'var(--font-roboto), Arial, sans-serif',
                    fontSize: '15px',
                    fontWeight: 600,
                    textDecoration: 'underline',
                    padding: '12px 28px',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    letterSpacing: '0.01em',
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '0.9')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '1')}
                >
                  Know More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
