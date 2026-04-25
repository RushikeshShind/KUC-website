'use client';

import Image from 'next/image';

export default function PodcastsSection() {
  return (
    <section>
      {/* Top Header Information gets normal background */}
      <div style={{ backgroundColor: '#FFF9EE', paddingTop: '80px', paddingBottom: '32px' }}>
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
          {/* Featured Podcasts Pill */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#FDF6ED', border: '1px solid #F3E6D6', padding: '6px 16px', borderRadius: '24px', marginBottom: '24px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            <span style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '11px', fontWeight: 600, color: '#75452F', letterSpacing: '0.05em' }}>FEATURED PODCASTS</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '42px', fontWeight: 400, color: '#75452F', marginBottom: '16px' }}>Listen & Reflect</h2>
          <p style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '16px', color: '#9CA3AF', opacity: 0.9 }}>Journey through mythology and emotion with guided conversations</p>
        </div>
      </div>

      {/* Podcast Cards Area Wrapped Entirely Inside Background Image */}
      <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Full-bleed Podcast Background Image provided by user */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, zIndex: 0 }}>
           <Image src="/images/podcast-bg-2e2e25.png" alt="Podcast Background" fill style={{ objectFit: 'cover', objectPosition: 'top center' }} />
        </div>

        {/* Padding box for spacing inside the wrapper over the background */}
        <div style={{ padding: '40px 20px', position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Cards Container */}
          <div style={{ display: 'flex', gap: '24px', maxWidth: '1000px', width: '100%', margin: '0 auto' }}>
            
            {/* Podcast Card: Dashavatar */}
            <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                {/* Image Component */}
                <div style={{ height: '180px', position: 'relative', backgroundColor: '#A67055' }}>
                  {/* Fallback pattern to map to copper-colored vibe in image */}
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("/images/about-bg.png")', backgroundSize: 'cover' }} />
                  
                  {/* Series Badge */}
                  <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: '#FFFFFF', padding: '6px 16px', borderRadius: '20px' }}>
                    <span style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '9px', fontWeight: 600, color: '#6B7280', letterSpacing: '0.05em' }}>SERIES • 15 EPISODES</span>
                  </div>
                </div>
                
                {/* Content Block */}
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 400, color: '#75452F', marginBottom: '12px' }}>Dashavatar of Emotions</h3>
                  <p style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', color: '#6B7280', lineHeight: '1.6', marginBottom: '24px' }}>
                    Explore the ten avatars of Vishnu as mirrors to our emotional landscape. Each episode reveals wisdom for navigating the inner world.
                  </p>
                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ flex: 1, backgroundColor: '#75452F', color: '#FFF9EE', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', fontWeight: 500, padding: '12px 0', borderRadius: '24px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        Listen Now
                    </button>
                    <button style={{ flex: 1, backgroundColor: '#FFFFFF', color: '#75452F', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', fontWeight: 500, padding: '12px 0', borderRadius: '24px', border: '1px solid #D1D5DB', cursor: 'pointer' }}>
                        View Series
                    </button>
                  </div>
                </div>
            </div>

            {/* Podcast Card: Mera Wajood */}
            <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                <div style={{ height: '180px', position: 'relative', backgroundColor: '#8B6554' }}>
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.3, backgroundImage: 'url("/images/about-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: '#FFFFFF', padding: '6px 16px', borderRadius: '20px' }}>
                    <span style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '9px', fontWeight: 600, color: '#6B7280', letterSpacing: '0.05em' }}>PERSONAL STORIES</span>
                  </div>
                </div>
                {/* Content Block */}
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 400, color: '#75452F', marginBottom: '12px' }}>Mera Wajood</h3>
                  <p style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', color: '#6B7280', lineHeight: '1.6', marginBottom: '24px' }}>
                    Raw, honest conversations about resilience, identity, and the journey of becoming. My personal stories of transformation and growth.
                  </p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ flex: 1, backgroundColor: '#75452F', color: '#FFF9EE', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', fontWeight: 500, padding: '12px 0', borderRadius: '24px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        Listen Now
                    </button>
                    <button style={{ flex: 1, backgroundColor: '#FFFFFF', color: '#75452F', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', fontWeight: 500, padding: '12px 0', borderRadius: '24px', border: '1px solid #D1D5DB', cursor: 'pointer' }}>
                        View Series
                    </button>
                  </div>
                </div>
            </div>

          </div>

          <div style={{ marginTop: '40px', marginBottom: '40px' }}>
            <button style={{ 
              backgroundColor: 'transparent', color: '#FFFFFF', 
              fontFamily: 'var(--font-roboto), sans-serif', fontSize: '15px', fontWeight: 500, 
              padding: '10px 48px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.4)', 
              cursor: 'pointer' 
            }}>
              Listen Now
            </button>
          </div>
        </div>
        
        {/* Logo Platform Banner neatly inside the bottom of the podcast wrapper or spanning outside */}
        <div style={{ width: '100%', position: 'relative', zIndex: 1, marginTop: 'auto' }}>
            <img src="/images/Platform 1 Section.png" alt="Podcast Platforms" style={{ width: '100%', display: 'block', backgroundColor: '#000000' }} />
        </div>
      </div>
    </section>
  );
}
