'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import ChapterNav from './ChapterNav';
import Footer from './Footer';

const chapters = [
  {
    num: '00',
    subtitle: null,
    title: 'Karishma\nChhatrapati',
    description:
      'From ancient mythology to modern self-discovery, this is a story of courage, resilience, and choosing your path.',
    scrollHint: 'Scroll to explore my journey',
    bg: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
    tint: 'rgba(60,20,0,0.45)',
    buttons: null,
  },
  {
    num: '01',
    subtitle: 'CHILDHOOD & EARLY YEARS',
    title: 'The\nBeginning',
    description:
      'Born into a world of stories and symbols, I grew up fascinated by mythology—the ancient narratives that spoke to something deeper within the human experience. Books became my companions, and mythology my playground. Little did I know, these stories would one day become my compass through life\'s most profound challenges.',
    scrollHint: null,
    // Replace with your own image: put it in public/ and use '/your-image.jpg'
    bg: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=1600&q=80',
    tint: 'rgba(40,15,5,0.50)',
    buttons: null,
  },
  {
    num: '02',
    subtitle: 'SELF-DISCOVERY THROUGH WRITING',
    title: 'The Path of\nWords',
    description:
      'Writing became my sanctuary. Through journaling and reflection, I discovered that mythology wasn\'t just about gods and heroes—it was a mirror to our own emotional landscapes. Each avatar, each archetype, held wisdom for navigating the complex terrain of the self. The pen became my tool for excavating truth.',
    scrollHint: null,
    bg: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=80',
    tint: 'rgba(30,20,5,0.50)',
    buttons: null,
  },
  {
    num: '03',
    subtitle: 'LIVING WITH DIABETES',
    title: 'Finding\nStrength in\nVulnerability',
    description:
      'Life tested me. When diabetes entered my life, it wasn\'t just a medical diagnosis—it was a teacher. It taught me the resilience, the importance of self-care, and how our bodies carry stories we need to listen to. In vulnerability, I found my voice. In sharing my struggles, I discovered I wasn\'t alone. This experience transformed my relationship with myself.',
    scrollHint: null,
    bg: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80',
    tint: 'rgba(40,20,0,0.52)',
    buttons: null,
  },
  {
    num: '04',
    subtitle: 'MERA WAJOOD',
    title: 'The Journey\nContinues',
    description:
      'Today I share this journey through podcasts, writings, and conversations. I explore the Dashavatar as emotional avatars, revealing how ancient wisdom speaks to modern hearts. This is \'Mera Wajood\'—my existence, my becoming. The invitation is open for you to join this path of discovery. Together, we walk toward wholeness.',
    scrollHint: null,
    bg: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1600&q=80',
    tint: 'rgba(30,15,5,0.50)',
    buttons: [
      { label: 'Listen to Podcast', href: '#' },
      { label: 'Read My Blog', href: '#' },
    ],
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);
  const showingFooter = useRef(false);
  const currentRef = useRef(0);

  const goTo = useCallback((target: number, dir?: number) => {
    if (isAnimating) return;
    if (target < 0 || target > chapters.length - 1) return;
    if (target === currentRef.current) return;

    const direction = dir ?? (target > currentRef.current ? 1 : -1);
    const from = currentRef.current;

    setIsAnimating(true);
    currentRef.current = target;
    setCurrent(target);

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    // Animate out current panel content
    if (contentRefs.current[from]) {
      tl.to(
        contentRefs.current[from],
        { opacity: 0, y: direction * -40, duration: 0.5, ease: 'power2.in' },
        0
      );
    }

    // Slide outgoing panel up/down
    tl.to(
      panelsRef.current[from],
      { y: direction * -100 + '%', duration: 0.9, ease: 'power3.inOut' },
      0
    );

    // Slide incoming panel from below/above
    gsap.set(panelsRef.current[target], { y: direction * 100 + '%' });
    tl.to(
      panelsRef.current[target],
      { y: '0%', duration: 0.9, ease: 'power3.inOut' },
      0
    );

    // Animate in new content
    if (contentRefs.current[target]) {
      gsap.set(contentRefs.current[target], { opacity: 0, y: direction * 50 });
      tl.to(
        contentRefs.current[target],
        { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
        0.45
      );
    }
  }, [isAnimating]);

  const showFooter = useCallback(() => {
    if (showingFooter.current || isAnimating) return;
    showingFooter.current = true;
    setIsAnimating(true);
    gsap.to(footerRef.current, {
      y: '0%',
      duration: 0.75,
      ease: 'power3.inOut',
      onComplete: () => setIsAnimating(false),
    });
  }, [isAnimating]);

  const hideFooter = useCallback(() => {
    if (!showingFooter.current || isAnimating) return;
    showingFooter.current = false;
    setIsAnimating(true);
    gsap.to(footerRef.current, {
      y: '100%',
      duration: 0.65,
      ease: 'power3.inOut',
      onComplete: () => setIsAnimating(false),
    });
  }, [isAnimating]);

  // Initialise panel positions + entrance animation
  useEffect(() => {
    panelsRef.current.forEach((p, i) => {
      if (!p) return;
      gsap.set(p, { y: i === 0 ? '0%' : '100%' });
    });
    if (footerRef.current) gsap.set(footerRef.current, { y: '100%' });

    // Entrance: fade + rise first panel content
    if (contentRefs.current[0]) {
      gsap.fromTo(
        contentRefs.current[0],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.25 }
      );
    }
  }, []);

  // Wheel / touch handler
  useEffect(() => {
    let wheelTimeout: ReturnType<typeof setTimeout> | null = null;
    let touchStartY = 0;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (wheelTimeout) return;
      wheelTimeout = setTimeout(() => { wheelTimeout = null; }, 800);

      const down = e.deltaY > 0;

      if (showingFooter.current) {
        if (!down) hideFooter();
        return;
      }

      if (down && currentRef.current === chapters.length - 1) {
        showFooter();
        return;
      }

      const next = currentRef.current + (down ? 1 : -1);
      goTo(next, down ? 1 : -1);
    };

    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const onTouchEnd = (e: TouchEvent) => {
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) < 40) return;
      const down = diff > 0;

      if (showingFooter.current) { if (!down) hideFooter(); return; }
      if (down && currentRef.current === chapters.length - 1) { showFooter(); return; }
      goTo(currentRef.current + (down ? 1 : -1), down ? 1 : -1);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [goTo, showFooter, hideFooter]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        if (showingFooter.current) return;
        if (currentRef.current === chapters.length - 1) { showFooter(); return; }
        goTo(currentRef.current + 1, 1);
      }
      if (e.key === 'ArrowUp') {
        if (showingFooter.current) { hideFooter(); return; }
        goTo(currentRef.current - 1, -1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, showFooter, hideFooter]);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden">
      {/* Chapter panels */}
      {chapters.map((ch, i) => (
        <div
          key={i}
          ref={(el) => { panelsRef.current[i] = el; }}
          className="panel"
        >
          {/* BG image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${ch.bg})` }}
          />
          {/* Colour tint */}
          <div className="absolute inset-0" style={{ backgroundColor: ch.tint }} />
          {/* Left-to-right dark gradient so text is readable */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(100deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 52%, rgba(0,0,0,0.08) 100%)',
            }}
          />
          {/* Large ghost number — bottom right */}
          <span
            style={{
              position: 'absolute',
              bottom: '-0.05em',
              right: '-0.02em',
              fontSize: 'clamp(160px, 26vw, 340px)',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.05)',
              lineHeight: 1,
              pointerEvents: 'none',
              userSelect: 'none',
              fontFamily: 'var(--font-inria), Georgia, serif',
            }}
          >
            {ch.num}
          </span>

          {/* ── CONTENT ── */}
          <div
            ref={(el) => { contentRefs.current[i] = el; }}
            style={{
              position: 'relative',
              zIndex: 10,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              paddingBottom: '10vh',
              paddingLeft: 'clamp(80px, 9vw, 150px)',
              paddingRight: 'clamp(40px, 5vw, 80px)',
              paddingTop: '72px',
            }}
          >
            {/* Top row: ghost chapter number (small) + subtitle */}
            <div style={{ marginBottom: '0.5rem' }}>
              <span
                style={{
                  fontSize: 'clamp(52px, 8vw, 100px)',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.15)',
                  lineHeight: 1,
                  fontFamily: 'var(--font-inria), Georgia, serif',
                  display: 'block',
                }}
              >
                {ch.num}
              </span>

              {ch.subtitle && (
                <p
                  style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.48)',
                    fontFamily: 'var(--font-inria), Georgia, serif',
                    marginTop: '0.5rem',
                  }}
                >
                  {ch.subtitle}
                </p>
              )}
            </div>

            {/* Bottom row: title LEFT + card RIGHT */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-end',
                gap: 'clamp(32px, 5vw, 80px)',
                width: '100%',
              }}
            >
              {/* Title block */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h1
                  style={{
                    fontFamily: 'var(--font-inria), Georgia, serif',
                    fontSize: 'clamp(42px, 6.2vw, 92px)',
                    fontWeight: 400,
                    color: '#ffffff',
                    lineHeight: 1.06,
                    whiteSpace: 'pre-line',
                    margin: 0,
                  }}
                >
                  {ch.title}
                </h1>

                {/* Scroll hint with mouse icon */}
                {ch.scrollHint && (
                  <div
                    style={{
                      marginTop: '1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      color: 'rgba(255,255,255,0.4)',
                      fontSize: '0.6rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      fontFamily: 'var(--font-inria), Georgia, serif',
                    }}
                  >
                    {/* Mouse scroll icon */}
                    <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="1" y="1" width="12" height="18" rx="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
                      <rect x="6" y="4" width="2" height="4" rx="1" fill="rgba(255,255,255,0.4)" />
                    </svg>
                    {ch.scrollHint}
                  </div>
                )}
              </div>

              {/* Description card — aligned to bottom-right */}
              <div
                style={{
                  background: 'rgba(12, 6, 2, 0.58)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 4,
                  padding: '1.4rem 1.6rem',
                  maxWidth: 320,
                  flexShrink: 0,
                  marginBottom: ch.buttons ? 0 : '0.25rem',
                }}
              >
                <p
                  style={{
                    fontSize: '0.83rem',
                    fontFamily: 'var(--font-inria), Georgia, serif',
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.78)',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {ch.description}
                </p>

                {ch.buttons && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1.1rem' }}>
                    {ch.buttons.map((btn) => (
                      <a key={btn.label} href={btn.href} className="btn-outline">
                        {btn.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Footer panel — slides up from bottom */}
      <div
        ref={footerRef}
        className="absolute bottom-0 left-0 right-0 z-30"
        style={{ transform: 'translateY(100%)' }}
      >
        <Footer />
      </div>

      {/* Side chapter navigation */}
      <ChapterNav
        current={current}
        onGo={(i) => goTo(i)}
      />
    </div>
  );
}
