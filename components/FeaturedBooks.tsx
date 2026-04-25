'use client';

import Image from 'next/image';

const books = [
  {
    title: 'Gambles of the Heart:',
    subtitle: 'A Redemption Story',
    image: '/images/image 7.png',
  },
  {
    title: 'Mystical Narratives',
    subtitle: 'Mesmerizing Conversations\nbetween Moonlight and Moonshine',
    image: '/images/image 8.png',
  },
  {
    title: 'Filmy Chick : Psycho-Filmising Life',
    subtitle: 'Mesmerizing Conversations\nbetween Moonlight and Moonshine',
    image: '/images/image 9.png',
  },
];

export default function FeaturedBooks() {
  return (
    <section style={{ backgroundColor: '#FFF9EE', position: 'relative', width: '100%' }}>
      {/* Container for content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '80px 64px 120px' }}>

        {/* Title */}
        <h2 style={{
          fontFamily: 'var(--font-inria), Georgia, serif',
          fontSize: '42px',
          fontWeight: 600,
          color: '#75452F',
          textAlign: 'center',
          marginBottom: '64px'
        }}>
          Explore Featured Books
        </h2>

        {/* Books Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
          {books.map((book, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '340px',
                aspectRatio: '3/4.5',
                marginBottom: '24px',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
              }}>
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-inria), Georgia, serif',
                fontSize: '20px',
                fontWeight: 600,
                color: '#75452F',
                textAlign: 'center',
                marginBottom: '8px',
                lineHeight: '1.2'
              }}>
                {book.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-inria), Georgia, serif',
                fontSize: '16px',
                color: '#75452F',
                textAlign: 'center',
                opacity: 0.7,
                whiteSpace: 'pre-line',
                lineHeight: '1.4'
              }}>
                {book.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Curved transition to white background below */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100px',
        backgroundColor: '#FFFFFF',
        clipPath: 'ellipse(70% 100% at 50% 100%)',
        zIndex: 1
      }} />

      {/* Optional: Add a subtle overlay or background effect if needed */}
    </section>
  );
}
