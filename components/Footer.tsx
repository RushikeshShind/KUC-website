'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer style={{ backgroundColor: '#FFFFFF', color: '#75452F', position: 'relative' }}>
      
    <footer style={{ backgroundColor: '#FFFFFF', color: '#75452F', position: 'relative' }}>
      
      {/* Newsletter Section */}
      <div style={{ padding: '0 80px 100px', display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{
          width: '100%',
          maxWidth: '1280px',
          backgroundColor: '#6A4333',
          borderRadius: '16px',
          padding: '60px 80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '32px',
          boxShadow: '0 50px 100px rgba(0,0,0,0.2)'
        }}>
          <h2 style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: '48px',
            fontWeight: 400,
            color: '#FFFFFF',
            margin: 0
          }}>
            Subscribe Newsletters
          </h2>

          <div style={{
            display: 'flex',
            backgroundColor: '#FFFFFF',
            borderRadius: '4px',
            width: '100%',
            maxWidth: '560px',
            height: '72px',
            padding: '4px',
            alignItems: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                padding: '0 24px',
                backgroundColor: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#272727',
                fontFamily: 'var(--font-roboto), sans-serif',
                fontSize: '16px',
              }}
            />
            <button
              style={{
                backgroundColor: '#FDE4D8',
                color: '#75452F',
                fontFamily: 'var(--font-inria), Georgia, serif',
                fontSize: '16px',
                fontWeight: 400,
                padding: '0 40px',
                height: '64px',
                borderRadius: '2px',
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              Subcribe Now
            </button>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 80px' }}>
        
        {/* Nav Links + Social */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '48px',
        }}>
          <div style={{ display: 'flex', gap: '48px' }}>
            {['About us', 'Podcasts', 'Books', 'Contact Me'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'var(--font-roboto)',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#272727',
                  textDecoration: 'none',
                  textTransform: 'none'
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            {/* FB */}
            <a href="#" style={{ color: '#000000' }}><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3l-.5 3H13v6.8c4.56-.93 8-4.96 8-9.8z"/></svg></a>
            {/* Twitter */}
            <a href="#" style={{ color: '#000000' }}><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
            {/* IG */}
            <a href="#" style={{ color: '#000000' }}><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
            {/* YT */}
            <a href="#" style={{ color: '#000000' }}><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48L15.5 11.75l-5.75 3.27z"/></svg></a>
          </div>
        </div>

        {/* Separator + Logo */}
        <div style={{ height: '1.5px', backgroundColor: '#E5E7EB', width: '100%', position: 'relative', marginBottom: '40px' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: '#FFFFFF', padding: '0 30px' }}>
            <Image src="/kuclogo.png" alt="Logo" width={90} height={90} />
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '24px 0 60px',
          fontFamily: 'var(--font-roboto)',
          fontSize: '14px',
          color: '#8C8C8C'
        }}>
          <p>© 2025. Karishma Chhatrapati. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
    </footer>
  );
}
