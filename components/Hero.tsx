'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: '#FFF9EE', // Top section gets the cream background
        paddingTop: '100px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingBottom: '80px',
        position: 'relative',
        overflow: 'hidden' // Cuts the circles cleanly outside the screen bounds
      }}
    >
      {/* 
        This is the absolute white block placed over the bottom of the section.
        It rises up 350px. Since the padding bottom is 80px, it overlaps the bottom 
        ~270px of the image, perfectly creating the visual effect where the background 
        color transitions from #FFF9EE to #FFFFFF exactly halfway down the image!
      */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '350px', backgroundColor: '#FFFFFF', zIndex: 0 }} />

      {/* 
        The two large circles positioned perfectly halfway off the screen.
        Relative to the full viewport section! 
      */}
      <div style={{ position: 'absolute', top: '75%', left: 0, transform: 'translate(-50%, -50%)', width: '500px', height: '500px', backgroundColor: '#FFE6E1', borderRadius: '50%', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', top: '75%', right: 0, transform: 'translate(50%, -50%)', width: '500px', height: '500px', backgroundColor: '#FFE6E1', borderRadius: '50%', zIndex: 0 }}></div>

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '60px 0 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          position: 'relative',
          zIndex: 1 // Above the background elements
        }}
      >
        {/* Main heading */}
        <h1
          style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: 'clamp(52px, 8vw, 100px)',
            lineHeight: '1.05',
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '24px',
            padding: '0 20px',
          }}
        >
          <span style={{ fontWeight: 400 }}>Choose Your</span><br />
          <strong style={{ fontWeight: 700 }}>Becoming</strong>
        </h1>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-roboto), Arial, sans-serif',
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: '1.65',
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '60px',
            maxWidth: '600px',
            padding: '0 20px',
          }}
        >
          Mythology isn&apos;t just ancient wisdom. It&apos;s an emotional roadmap.<br />
          Here, we explore the inner world—through stories, symbols, and soul-work.
        </p>

        {/* Massive Image Container: Extended maxWidth to 1200px per user request! */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '1200px', zIndex: 2, display: 'flex', justifyContent: 'center' }}>

          <div style={{
            position: 'relative',
            width: '100%',
            borderRadius: '10px',
            padding: '0 20px',
          }}>
            {/* CTA Button perfectly straddling the overlap between space and image! */}
            <div style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
              <button
                style={{
                  backgroundColor: '#75452F',
                  color: '#FFF9EE',
                  fontFamily: 'var(--font-roboto), sans-serif',
                  fontSize: '14px',
                  fontWeight: 700,
                  padding: '16px 40px',
                  borderRadius: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: '0.02em',
                  transition: 'opacity 0.2s',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 4px 12px rgba(117,69,47,0.2)'
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '0.85')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '1')}
              >
                Start Listening
              </button>
            </div>

            {/* The Original Natively Handled Image block */}
            <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
              <Image
                src="/images/hero-image.png"
                alt="Hero image"
                width={1200}
                height={650}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                priority
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
