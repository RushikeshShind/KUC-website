'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const chapters = [
  { id: 1, title: 'Chapter One: The Title of the Chapter', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 2, title: 'Chapter Two: The Journey Begins', content: 'Explore the foundations of self-discovery through mythological narratives and modern emotional understanding.' },
  { id: 3, title: 'Chapter Three: Trials and Triumphs', content: 'Deep dive into the emotional landscapes that define our human experience and the archetypes that guide us.' },
  { id: 4, title: 'Chapter Four: A Lesson Learned', content: 'Discovering wisdom in the unexpected places of our daily lives and ancient stories alike.' },
  { id: 5, title: 'Chapter Five: The Path Forward', content: 'Integrating the lessons learned for a more fulfilled and emotionally intelligent future.' },
];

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

export default function BooksContent() {
  const [openChapter, setOpenChapter] = useState<number | null>(1);

  return (
    <div style={{ backgroundColor: '#ffffffff' }}>

      {/* 1. Hero Section */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '120px 80px 80px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ flex: 1.2 }}>
          <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', fontWeight: 700, color: '#75452F', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
            Newly Launched
          </p>
          <h1 style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: '64px',
            fontWeight: 700,
            color: '#75452F',
            lineHeight: '1.1',
            marginBottom: '12px'
          }}>
            Mystical Narratives
          </h1>
          <h2 style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: '52px',
            fontWeight: 700,
            color: '#75452F',
            marginBottom: '16px'
          }}>
            Mesmerising Conversations
          </h2>
          <p style={{
            fontFamily: 'var(--font-inria)',
            fontSize: '28px',
            color: '#75452F',
            fontStyle: 'italic',
            marginBottom: '32px'
          }}>
            between Moonlight and Moonshine
          </p>
          <p style={{
            fontFamily: 'var(--font-inria)',
            fontSize: '16px',
            color: '#75452F',
            lineHeight: '1.6',
            maxWidth: '500px',
            marginBottom: '48px',
            opacity: 0.8
          }}>
            Life is about navigating through the terrains of emotions, brought about by people, situations and events. Moonshine seeks wisdom from her beloved Moonlight to heal and live through each day and the challenges it brings.
          </p>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '64px' }}>
            <button style={{
              backgroundColor: '#75452F', color: '#FFF9EE',
              fontFamily: 'var(--font-roboto)', fontSize: '14px', fontWeight: 600,
              padding: '16px 40px', borderRadius: '99px', border: 'none', cursor: 'pointer'
            }}>
              Order Today
            </button>
            <button style={{
              backgroundColor: 'transparent', color: '#75452F',
              fontFamily: 'var(--font-roboto)', fontSize: '14px',
              padding: '16px 40px', borderRadius: '99px',
              border: '1px solid #75452F', cursor: 'pointer'
            }}>
              Read More
            </button>
          </div>

          <div style={{ display: 'flex', gap: '48px', borderTop: '1px solid rgba(117, 69, 47, 0.15)', paddingTop: '40px' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#75452F', fontWeight: 700, marginBottom: '4px' }}>Pages</p>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '13px', color: '#75452F' }}>320 Page</p>
            </div>
            <div style={{ width: '1px', backgroundColor: 'rgba(117, 69, 47, 0.15)' }} />
            <div>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#75452F', fontWeight: 700, marginBottom: '4px' }}>Language</p>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '13px', color: '#75452F' }}>English</p>
            </div>
            <div style={{ width: '1px', backgroundColor: 'rgba(117, 69, 47, 0.15)' }} />
            <div>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#75452F', fontWeight: 700, marginBottom: '4px' }}>Ratings</p>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '13px', color: '#75452F' }}>4.5/5 (300 ratings)</p>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, position: 'relative', height: '700px' }}>
          <Image src="/images/book.png" alt="Book Cover" fill style={{ objectFit: 'contain', objectPosition: 'right' }} priority />
        </div>
      </div>

      {/* 2. Chapters Section */}
      <div style={{ maxWidth: '1440px', margin: '140px auto', padding: '0 80px', display: 'flex', gap: '80px', alignItems: 'center' }}>
        <div style={{ flex: 1, position: 'relative', height: '600px' }}>
          {/* Decorative Circle from reference */}
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '400px',
            height: '400px',
            backgroundColor: '#ffffffff',
            borderRadius: '50%',
            opacity: 0.5
          }} />
          <Image src="/images/book2nd.png" alt="Book Open" fill style={{ objectFit: 'contain', zIndex: 2 }} />
        </div>

        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', fontWeight: 700, color: '#75452F', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Why Choose This Book
          </p>
          <h2 style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: '48px',
            fontWeight: 700,
            color: '#75452F',
            lineHeight: '1.1',
            marginBottom: '48px'
          }}>
            What is Inside Book<br />Chapters Covered
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {chapters.map((ch) => (
              <div
                key={ch.id}
                style={{
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #EAEAEA',
                  overflow: 'hidden',
                }}
              >
                <div
                  onClick={() => setOpenChapter(openChapter === ch.id ? null : ch.id)}
                  style={{
                    padding: '24px 32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '18px', fontWeight: 500, color: '#272727' }}>
                    {ch.title}
                  </span>
                  <span style={{
                    transition: 'transform 0.3s',
                    transform: openChapter === ch.id ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#272727" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                  </span>
                </div>
                {openChapter === ch.id && (
                  <div style={{ padding: '0 32px 24px', fontFamily: 'var(--font-inria)', fontSize: '15px', color: '#525252', lineHeight: '1.6' }}>
                    {ch.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Preview Section */}
      <div style={{ backgroundColor: '#75452F', padding: '60px 0' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 80px', display: 'flex', alignItems: 'center', gap: '80px' }}>
          <div style={{ flex: 0.8 }}>
            <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', fontWeight: 700, color: '#FFF9EE', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
              Book Preview
            </p>
            <h2 style={{
              fontFamily: 'var(--font-inria), Georgia, serif',
              fontSize: '52px',
              fontWeight: 700,
              color: '#FFF9EE',
              lineHeight: '1.1'
            }}>
              Chapter Preview
            </h2>
          </div>
          <div style={{ flex: 1.2, position: 'relative', height: '420px', borderRadius: '16px', overflow: 'hidden' }}>
            <Image src="/images/chapterpreview.png" alt="Chapter Preview" fill style={{ objectFit: 'contain' }} />
          </div>
        </div>
      </div>

      {/* 4. Explore Featured Books (Matching Home Page) */}
      <section style={{ backgroundColor: '#FFF9EE', position: 'relative', width: '100%', padding: '100px 0 140px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px' }}>
          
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px' }}>
            {books.map((book, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3/4.5',
                  marginBottom: '32px',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                  transition: 'transform 0.3s ease',
                  borderRadius: '4px',
                  overflow: 'hidden'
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
                  fontSize: '22px',
                  fontWeight: 600,
                  color: '#75452F',
                  textAlign: 'center',
                  marginBottom: '12px',
                  lineHeight: '1.2'
                }}>
                  {book.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-inria), Georgia, serif',
                  fontSize: '16px',
                  color: '#75452F',
                  textAlign: 'center',
                  opacity: 0.8,
                  whiteSpace: 'pre-line',
                  lineHeight: '1.5'
                }}>
                  {book.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Curvey Bottom transition as in Home Page */}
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
      </section>

    </div>
  );
}
