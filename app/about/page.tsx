'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Play } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const chapters = [
  {
    id: '00',
    title: 'Karishma Chhatrapati',
    category: 'BEHIND THE NINE',
    heroHeader: "From ancient mythology to modern self-discovery, this is a story of courage, resilience, and choosing your path.",
    description: "A lifelong listener to stories both ancient and personal. My work today centres on helping people understand their inner world through words, reflection, and honest conversation. And this is my story - of courage, of listening inward, and choosing my path. Now, I share this journey with you through all of my reflections and conversations that help others come home to themselves.",
    image: '/images/about-bg.png',
    tag: 'Chapter 00',
  },
  {
    id: '01',
    category: 'CHILDHOOD & EARLY YEARS',
    title: 'The Beginning',
    heroHeader: "Where 'Curiosity' Took Root",
    description: "From a very young age, I was drawn to stories that carried meaning beyond words. Mythology spoke to something deep inside me, something I couldn't yet name. Books felt like home, and imagination slowly became my true refuge. I learned to sit with wonder, emotion, and meaning. I'd say what began as curiosity slowly grew into a compass I will now carry through life.",
    image: '/images/blog-1.png',
    tag: 'Chapter 01',
  },
  {
    id: '02',
    category: 'SELF-DISCOVERY THROUGH WRITING',
    title: 'The Path of Words',
    heroHeader: "The Words That Led Me 'Inward'",
    description: "Through writing, I began to understand myself. Journaling helped me slow down and notice what I was feeling. Mythology revealed itself as emotional truth with reflections of our inner lives. With every page, I felt closer to who I really was. Writing became my way back to myself.",
    image: '/images/about-bg.png',
    tag: 'Chapter 02',
  },
  {
    id: '03',
    category: 'LIVING WITH DIABETES',
    title: 'Finding Strength in Vulnerability',
    heroHeader: "Learning to Listen to My Body",
    description: "When diabetes entered my life, it changed how I listened - to my body, my limits, and my needs. It wasn't just a diagnosis. It became a teacher. It taught me care and the courage to slow down. Through vulnerability, I learned to speak more kindly to myself. And in sharing my journey, I realised I was never alone. This experience reshaped how I relate to myself with patience, respect, and compassion.",
    image: '/images/blog-2.png',
    tag: 'Chapter 03',
  },
  {
    id: '04',
    category: 'MERA WAJOOD',
    title: 'The Journey Continues',
    heroHeader: "Here, As I Am",
    description: "Today, I share this journey through writing, podcasts, and quiet conversations. I explore the Dashavatar as emotional reflections of ancient wisdom speaking to modern lives. 'Mera Wajood' is my presence, my lived truth, my becoming. This is not a destination. It is a shared path. If it speaks to you, I invite you to walk the path alongside me.",
    image: '/images/podcast-bg-2e2e25.png',
    tag: 'Chapter 04',
    actions: [
      { text: 'Listen to Podcast', link: '/podcasts', primary: true },
      { text: 'Read My Blog', link: '/blogs', primary: false }
    ]
  }
];

function ChapterSection({ chapter, index, total, activeIndex }: { chapter: any, index: number, total: number, activeIndex: number }) {
  const ref = useRef(null);

  return (
    <section ref={ref} id={`chapter-${chapter.id}`} style={{ height: 'calc(100vh - 80px)', position: 'relative', width: '100%', overflow: 'hidden' }}>

      {/* Background Image with Dark Overlay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src={chapter.image}
          alt={chapter.title}
          fill
          style={{ objectFit: 'cover' }}
          priority={index === 0}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.7) 100%)',
        }} />
      </div>

      <div style={{ maxWidth: '1440px', margin: '0 auto', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', padding: '0 100px' }}>

        {/* Left Side Content Area (Title, ID) */}
        <div style={{ flex: '1.2', position: 'relative', zIndex: 10 }}>

          {/* Large Ghosted Number (Left) - Adjusted position to avoid overlap */}
          <div style={{
            position: 'absolute',
            top: '-80px',
            left: '-20px',
            fontSize: '240px',
            fontFamily: 'var(--font-playfair)',
            color: '#FFFFFF',
            opacity: 0.08,
            fontWeight: 700,
            lineHeight: 1,
            pointerEvents: 'none'
          }}>
            {chapter.id}
          </div>

          <div style={{ position: 'relative' }}>
            {chapter.category && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.6 }}
                style={{
                  color: '#FFF9EE',
                  fontFamily: 'var(--font-roboto)',
                  fontSize: '12px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                  fontWeight: 400
                }}
              >
                {chapter.category}
              </motion.p>
            )}

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                color: '#FFFFFF',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(48px, 5.5vw, 84px)',
                fontWeight: 400,
                lineHeight: '1.1',
                marginBottom: '28px',
                maxWidth: '12ch'
              }}
            >
              {chapter.title}
            </motion.h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', opacity: 0.4 }}>
              <div style={{ width: '60px', height: '1px', backgroundColor: '#FFFFFF' }} />
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#FFFFFF' }} />
            </div>
          </div>
        </div>

        {/* Right Side Content Area (Description Box) */}
        <div style={{ flex: '0.8', display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative', zIndex: 10 }}>

          {chapter.heroHeader && index !== 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              style={{
                color: '#FFF9EE',
                fontFamily: 'var(--font-playfair)',
                fontSize: '22px',
                fontStyle: 'italic',
                alignSelf: 'flex-end',
                paddingRight: '20px',
                fontWeight: 300
              }}
            >
              {chapter.heroHeader}
            </motion.p>
          )}

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              backgroundColor: 'rgba(20, 15, 10, 0.75)',
              backdropFilter: 'blur(20px)',
              padding: '48px 40px',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
              maxWidth: '540px'
            }}
          >
            <p style={{
              color: '#FFF9EE',
              fontFamily: 'var(--font-inter)',
              fontSize: '17px',
              lineHeight: '1.85',
              fontWeight: 300,
              opacity: 0.9
            }}>
              {chapter.description}
            </p>

            <div style={{ marginTop: '40px', display: 'flex', gap: '16px' }}>
              {chapter.actions ? (
                chapter.actions.map((action: any, idx: number) => (
                  <button
                    key={idx}
                    style={{
                      backgroundColor: action.primary ? '#FFFFFF' : 'transparent',
                      color: action.primary ? '#000000' : '#FFFFFF',
                      border: action.primary ? 'none' : '1px solid rgba(255,255,255,0.3)',
                      padding: '12px 32px',
                      borderRadius: '99px',
                      fontFamily: 'var(--font-inter)',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    {action.primary && <Play size={14} fill="currentColor" />}
                    {action.text}
                  </button>
                ))
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [activeChapter, setActiveChapter] = useState('00');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const chapter of chapters) {
        const element = document.getElementById(`chapter-${chapter.id}`);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveChapter(chapter.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeIndex = chapters.findIndex(c => c.id === activeChapter);

  return (
    <div style={{ backgroundColor: '#000', color: '#FFF9EE', scrollSnapType: 'y mandatory', height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <Navbar />

      <main style={{ paddingTop: '80px' }}>
        {chapters.map((chapter, index) => (
          <div key={chapter.id} style={{ scrollSnapAlign: 'start' }}>
            <ChapterSection chapter={chapter} index={index} total={chapters.length} activeIndex={activeIndex} />
          </div>
        ))}
      </main>

      <div style={{ backgroundColor: '#FFF9EE', position: 'relative', scrollSnapAlign: 'start' }}>
        <div style={{ position: 'absolute', top: '-100px', left: 0, width: '100%', height: '100px', pointerEvents: 'none' }}>
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
            <path d="M0 0C360 80 1080 80 1440 0V100H0V0Z" fill="#FFF9EE" />
          </svg>
        </div>
        <Footer />
      </div>

      {/* Sidebar Progressive Navigation */}
      <div style={{ position: 'fixed', left: '60px', top: '50%', transform: 'translateY(-50%)', zIndex: 100, pointerEvents: 'none' }}>
        <div style={{ height: '400px', width: '1px', backgroundColor: 'rgba(255,255,255,0.1)', position: 'relative' }}>

          {chapters.map((ch, i) => {
            const isPassed = i <= activeIndex;
            const isActive = i === activeIndex;

            return (
              <div
                key={ch.id}
                onClick={() => {
                  const element = document.getElementById(`chapter-${ch.id}`);
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  position: 'absolute',
                  top: `${(i / (chapters.length - 1)) * 100}%`,
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  alignItems: 'center',
                  pointerEvents: 'auto',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: isPassed ? '#FFF9EE' : 'rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  boxShadow: isPassed ? '0 0 10px rgba(255,249,238,0.4)' : 'none',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }} />

                {isPassed && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    style={{
                      position: 'absolute',
                      left: '26px',
                      whiteSpace: 'nowrap',
                      backgroundColor: isActive ? 'rgba(117, 69, 47, 0.8)' : 'rgba(40, 30, 25, 0.5)',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <span style={{ color: '#FFF9EE', fontFamily: 'var(--font-inter)', fontSize: '11px', fontWeight: isActive ? 600 : 400, letterSpacing: '0.04em' }}>
                      {ch.tag}
                    </span>
                  </motion.div>
                )}
              </div>
            );
          })}

          <div style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            width: '1px',
            backgroundColor: '#FFF9EE',
            height: `${(activeIndex / (chapters.length - 1)) * 100}%`,
            transform: 'translateX(-50%)',
            transition: 'height 0.4s ease-out',
            opacity: 0.3
          }} />
        </div>
      </div>
    </div>
  );
}
