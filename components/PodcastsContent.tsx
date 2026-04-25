'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const latestEpisodes = [
  {
    title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals',
    image: '/images/blog-1.png',
    date: '2 Days ago',
    duration: '42 min'
  },
  {
    title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals',
    image: '/images/blog-2.png',
    date: '2 Days ago',
    duration: '18 min'
  },
  {
    title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals',
    image: '/images/blog-3.png',
    date: '2 Days ago',
    duration: '35 min'
  },
  {
    title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals',
    image: '/images/blog-4.png',
    date: '2 Days ago',
    duration: '58 min'
  }
];

export default function PodcastsContent() {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <div style={{ backgroundColor: '#FFFFFF', paddingTop: '80px', position: 'relative' }}>
      
      {/* 1. Hero Header */}
      <div style={{ position: 'relative', width: '100%', height: '700px', overflow: 'hidden' }}>
        <Image 
          src="/images/podcast header.png" 
          alt="Podcast Header" 
          fill 
          style={{ objectFit: 'cover' }} 
          priority 
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)' }} />
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          padding: '0 80px',
          maxWidth: '1440px',
          margin: '0 auto'
        }}>
          {/* Badge */}
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            padding: '6px 16px', 
            borderRadius: '99px',
            width: 'fit-content',
            marginBottom: '32px',
            backdropFilter: 'blur(4px)',
            border: '0.5px solid rgba(255,255,255,0.2)'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg>
            <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#FFFFFF', letterSpacing: '0.05em' }}>New Episode Every Week</span>
          </div>

          <h1 style={{ 
            fontFamily: 'var(--font-inria), Georgia, serif', 
            fontSize: '72px', 
            fontWeight: 400, 
            color: '#FFFFFF', 
            lineHeight: '1.1',
            maxWidth: '650px',
            marginBottom: '32px'
          }}>
            Stories, Symbols, & the Path to Self
          </h1>

          <p style={{ 
            fontFamily: 'var(--font-inria)', 
            fontSize: '18px', 
            color: '#FFFFFF', 
            lineHeight: '1.6', 
            maxWidth: '500px', 
            marginBottom: '48px',
            opacity: 0.9 
          }}>
            Through words and ancient wisdom, I explore the emotional landscapes within us all. Join me on this journey of reflection and rediscovery.
          </p>

          <div style={{ display: 'flex', gap: '20px' }}>
            <button 
              onClick={() => setShowPlayer(true)}
              style={{
                backgroundColor: '#FFFFFF', color: '#75452F',
                fontFamily: 'var(--font-roboto)', fontSize: '14px', fontWeight: 600,
                padding: '16px 36px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
              <span style={{ fontSize: '12px' }}>▶</span> Play Latest Episode
            </button>
            <button style={{
              backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF',
              fontFamily: 'var(--font-roboto)', fontSize: '14px',
              padding: '16px 36px', borderRadius: '99px',
              border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer',
              backdropFilter: 'blur(4px)'
            }}>
              Browse All Episodes
            </button>
          </div>
        </div>
      </div>

      {/* 2. Platform Availability */}
      <div style={{ backgroundColor: '#FFFFFF', padding: '60px 80px' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '32px', fontWeight: 700, color: '#272727' }}>
            Podcast Available On
          </h2>
          <div style={{ position: 'relative', width: '70%', height: '60px' }}>
            <Image
              src="/images/podcast available.png"
              alt="Available on platforms"
              fill
              style={{ objectFit: 'contain', objectPosition: 'right' }}
            />
          </div>
        </div>
      </div>

      {/* 3. Latest Episodes Section */}
      <div style={{ maxWidth: '1280px', margin: '100px auto', padding: '0 64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2"><path d="M2 12s3-4 5-4 4 4 6 4 5-4 5-4" strokeLinecap="round" /><path d="M2 12s3-1.5 5-1.5 4 1.5 6 1.5 5-1.5 5-1.5" strokeLinecap="round" opacity="0.3" /></svg>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '32px', fontWeight: 600, color: '#75452F' }}>
            Latest Episodes
          </h2>
        </div>
        
        {/* Featured Episode Card */}
        <div style={{ position: 'relative', width: '100%', height: '520px', borderRadius: '24px', overflow: 'hidden', marginBottom: '40px' }}>
          <Image
            src="/images/latestesp.png"
            alt="Understanding Matsya"
            fill
            style={{ objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, padding: '60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <span style={{ backgroundColor: '#75452F', color: '#FFFFFF', fontSize: '10px', padding: '6px 14px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>New Episode</span>
              <span style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#FFFFFF', fontSize: '10px', padding: '6px 14px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.1em', backdropFilter: 'blur(4px)' }}>Dashavatar of Emotions</span>
            </div>

            <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '48px', fontWeight: 600, color: '#FFFFFF', marginBottom: '20px', maxWidth: '600px', lineHeight: '1.1' }}>
              Understanding Matsya - The First Avatar
            </h3>

            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', maxWidth: '500px', marginBottom: '32px' }}>
              The fish avatar teaches us about survival instincts, preservation, and navigating the floods of overwhelming emotion. Discover how ancient mythology illuminates our modern emotional...
            </p>

            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '40px', color: '#FFFFFF', fontSize: '13px', opacity: 0.8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                32 min
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                Dec 15, 2024
              </div>
            </div>

            <button 
              onClick={() => setShowPlayer(true)}
              style={{
                backgroundColor: '#FFFFFF', color: '#75452F',
                fontFamily: 'var(--font-roboto)', fontSize: '14px', fontWeight: 600,
                padding: '14px 32px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '10px', width: 'fit-content'
              }}>
              <span style={{ fontSize: '12px' }}>▶</span> Listen Now
            </button>
          </div>
        </div>

        {/* Episode Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '64px' }}>
          {[
            { cat: 'DASHAVATAR OF EMOTIONS', title: 'The Kurma Within - Finding Stability', date: 'Dec 8, 2024', time: '28 min', image: '/images/blog-1.png' },
            { cat: 'DASHAVATAR OF EMOTIONS', title: 'Varaha - The Protector Archetype', date: 'Dec 1, 2024', time: '35 min', image: '/images/blog-2.png' },
            { cat: 'MERA WAJOOD', title: 'Finding My Voice Through Silence', date: 'Nov 24, 2024', time: '41 min', image: '/images/blog-3.png' },
            { cat: 'MERA WAJOOD', title: 'Resilience Through Diabetes', date: 'Nov 17, 2024', time: '38 min', image: '/images/blog-4.png' }
          ].map((ep, i) => (
            <div key={i} style={{ cursor: 'pointer' }}>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
                <Image src={ep.image} alt={ep.title} fill style={{ objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(255,255,255,0.9)', color: '#75452F', fontSize: '9px', fontWeight: 700, padding: '4px 8px', borderRadius: '2px' }}>{ep.cat}</span>
                <span style={{ position: 'absolute', bottom: '12px', right: '12px', backgroundColor: 'rgba(0,0,0,0.6)', color: '#FFFFFF', fontSize: '9px', padding: '4px 8px', borderRadius: '2px', backdropFilter: 'blur(4px)' }}>{ep.time}</span>
              </div>
              <h4 style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 600, color: '#75452F', lineHeight: '1.4', marginBottom: '8px' }}>{ep.title}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#8C8C8C', fontSize: '11px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                {ep.date}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button style={{
            backgroundColor: '#75452F', color: '#FFF9EE',
            fontFamily: 'var(--font-roboto)', fontSize: '14px', fontWeight: 600,
            padding: '16px 48px', borderRadius: '99px', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '12px', margin: '0 auto'
          }}>
            <span style={{ fontSize: '14px' }}>▶</span> Play All Episodes
          </button>
        </div>
      </div>

      {/* 4. Browse by Series */}
      <div style={{ backgroundColor: '#FFFFFF', padding: '100px 64px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '32px', fontWeight: 600, color: '#75452F', marginBottom: '40px' }}>
            Browse by Series
          </h2>
          
          {/* Category Filters */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '64px', flexWrap: 'wrap' }}>
            {['All Podcasts', 'Dashavatar of Emotions', 'Mera Wajood', 'Mythology & Self'].map((filter, i) => (
              <button key={i} style={{
                padding: '12px 28px',
                borderRadius: '99px',
                border: 'none',
                fontFamily: 'var(--font-inria)',
                fontSize: '15px',
                fontWeight: i === 0 ? 600 : 400,
                backgroundColor: i === 0 ? '#75452F' : '#F9F4EE',
                color: i === 0 ? '#FFFFFF' : '#75452F',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}>
                {filter}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
            {[
              { cat: 'DASHAVATAR OF EMOTIONS', title: 'Understanding Matsya - The First Avatar', desc: 'The fish avatar teaches us about survival instincts, preservation, and navigating the floods of', image: '/images/latestesp.png' },
              { cat: 'DASHAVATAR OF EMOTIONS', title: 'The Kurma Within - Finding Stability', desc: 'Explore how the tortoise avatar reveals the power of grounding and finding stability in life\'s churning', image: '/images/blog-1.png' },
              { cat: 'DASHAVATAR OF EMOTIONS', title: 'Varaha - The Protector Archetype', desc: 'The boar avatar\'s lesson on digging deep to rescue what\'s been lost or buried within our', image: '/images/blog-2.png' },
              { cat: 'MERA WAJOOD', title: 'Finding My Voice Through Silence', desc: 'A personal story about the journey from self-doubt to self-expression, and learning to honor your own', image: '/images/blog-3.png' },
              { cat: 'MERA WAJOOD', title: 'Resilience Through Diabetes', desc: 'An intimate conversation about living with chronic illness, finding strength in vulnerability, and redefining', image: '/images/blog-4.png' },
              { cat: 'MYTHOLOGY & SELF', title: 'The Shadow Self', desc: 'Understanding and integrating the hidden parts of ourselves for wholeness and healing through', image: '/images/blog-2.png' }
            ].map((s, i) => (
              <div key={i} style={{ cursor: 'pointer' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden', marginBottom: '20px' }}>
                  <Image src={s.image} alt={s.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ 
                  backgroundColor: '#F9F4EE', 
                  color: '#75452F', 
                  fontSize: '9px', 
                  fontWeight: 700, 
                  padding: '4px 10px', 
                  borderRadius: '2px',
                  width: 'fit-content',
                  marginBottom: '12px',
                  textTransform: 'uppercase'
                }}>
                  {s.cat}
                </div>
                <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', fontWeight: 600, color: '#75452F', lineHeight: '1.3', marginBottom: '10px' }}>
                  {s.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-inria)', fontSize: '12px', color: '#8C8C8C', lineHeight: '1.5' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Read Articles & Blogs Section */}
      <div style={{ maxWidth: '1440px', margin: '140px auto 100px', padding: '0 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '32px' }}>
          {/* Left Geometric Box */}
          <div style={{ 
            position: 'relative', 
            height: '420px', 
            borderRadius: '4px', 
            overflow: 'hidden', 
            backgroundColor: '#B59481',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            cursor: 'pointer'
          }}>
            <Image src="/images/readbox.png" alt="Read Articles" fill style={{ objectFit: 'cover' }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2 style={{ fontFamily: 'var(--font-roboto)', fontSize: '32px', fontWeight: 700, color: '#1A2A40', marginBottom: '8px', lineHeight: '1.2' }}>
                Read my<br />articles & blogs
              </h2>
              <Link href="/blogs" style={{ fontFamily: 'var(--font-roboto)', fontSize: '14px', color: '#1A2A40', textDecoration: 'none', fontWeight: 600 }}>
                See More
              </Link>
            </div>
          </div>

          {/* Middle Article Card */}
          <div style={{ cursor: 'pointer' }}>
            <div style={{ position: 'relative', width: '100%', height: '240px', borderRadius: '16px', overflow: 'hidden', marginBottom: '20px' }}>
              <Image src="/images/blog-1.png" alt="Life Is a Game" fill style={{ objectFit: 'cover' }} />
            </div>
            <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', marginBottom: '8px' }}>
              Creativity
            </p>
            <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', fontWeight: 700, color: '#272727', lineHeight: '1.3', marginBottom: '12px' }}>
              Life Is a Game — But Have You<br />Forgotten How to Play?
            </h3>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#525252', lineHeight: '1.6' }}>
              What if the lessons we needed most weren't found in books, but on the game boards of our childhood? We rolled the dice, climbed ladders...
            </p>
          </div>

          {/* Right Article Card */}
          <div style={{ cursor: 'pointer' }}>
            <div style={{ position: 'relative', width: '100%', height: '240px', borderRadius: '16px', overflow: 'hidden', marginBottom: '20px' }}>
              <Image src="/images/blog-2.png" alt="Life constant evolution" fill style={{ objectFit: 'cover' }} />
            </div>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#525252', lineHeight: '1.6' }}>
              Life is a constant evolution. Just as we adapt to the changing seasons, we must learn to embrace the shifts in our lives and find new opportunities for growth and transformation.
            </p>
          </div>
        </div>
      </div>

      {/* 7. Full Screen Podcast Player Modal */}
      {showPlayer && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(12px)',
          padding: '40px'
        }}>
          {/* Modal Container */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '90vh',
            backgroundColor: '#FFF9EE',
            borderRadius: '24px',
            boxShadow: '0 50px 100px rgba(0,0,0,0.4)',
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setShowPlayer(false)}
              style={{
                position: 'absolute',
                top: '30px',
                right: '30px',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.9)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>

            {/* Modal Header/Image */}
            <div style={{ position: 'relative', width: '100%', height: '400px', flexShrink: 0 }}>
              <Image src="/images/latestesp.png" alt=" Matsya" fill style={{ objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }} />
              <div style={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                  <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', fontSize: '10px', padding: '6px 12px', borderRadius: '4px', textTransform: 'uppercase', color: '#FFF', letterSpacing: '0.05em' }}>Dashavatar of Emotions</span>
                  <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', fontSize: '10px', padding: '6px 12px', borderRadius: '4px', textTransform: 'uppercase', color: '#FFF' }}>New</span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-inria)', fontSize: '42px', fontWeight: 600, color: '#FFFFFF', marginBottom: '12px' }}>
                  Understanding Matsya - The First Avatar
                </h2>
                <div style={{ display: 'flex', gap: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '13px' }}>
                  <span>Dec 15, 2024</span>
                  <span>32 min</span>
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div style={{ padding: '40px', backgroundColor: '#FFFFFF' }}>
              <div style={{ width: '100%', height: '4px', backgroundColor: '#E5E7EB', borderRadius: '2px', position: 'relative', marginBottom: '16px' }}>
                <div style={{ width: '40%', height: '100%', backgroundColor: '#75452F', borderRadius: '2px' }} />
                <div style={{ position: 'absolute', left: '40%', top: '50%', transform: 'translate(-50%, -50%)', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#75452F' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8C8C8C', marginBottom: '32px' }}>
                <span>0:00</span>
                <span>32 min</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><svg width="20" height="20" fill="#75452F" viewBox="0 0 24 24"><path d="M14.83 12l-4.83 4.83V7.17L14.83 12z"/></svg></button>
                  <button style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#75452F', border: 'none', color: '#FFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '24px' }}>||</span>
                  </button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><svg width="20" height="20" fill="#75452F" viewBox="0 0 24 24"><path d="M9.17 12l4.83-4.83v9.66L9.17 12z"/></svg></button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <svg width="20" height="20" fill="#75452F" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                  <div style={{ width: '100px', height: '4px', backgroundColor: '#E5E7EB', borderRadius: '2px' }}>
                    <div style={{ width: '70%', height: '100%', backgroundColor: '#75452F', borderRadius: '2px' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Details & Other Platforms */}
            <div style={{ padding: '0 40px 40px' }}>
              <div style={{ paddingTop: '40px', borderTop: '1px solid #E5E7EB' }}>
                <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '24px', fontWeight: 600, color: '#272727', marginBottom: '16px' }}>About This Episode</h3>
                <p style={{ fontFamily: 'var(--font-inria)', fontSize: '15px', color: '#525252', lineHeight: '1.6', marginBottom: '40px' }}>
                  The fish avatar teaches us about survival instincts, preservation, and navigating the floods of overwhelming emotion. Discover how ancient mythology illuminates our modern emotional challenges.
                </p>
                
                <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '24px', fontWeight: 600, color: '#272727', marginBottom: '24px' }}>Listen On Other Platforms</h3>
                <div style={{ position: 'relative', width: '100%', height: '60px', marginBottom: '60px' }}>
                  <Image src="/images/popuplisten.png" alt="Other platforms" fill style={{ objectFit: 'contain', objectPosition: 'left' }} />
                </div>

                <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '24px', fontWeight: 600, color: '#272727', marginBottom: '32px' }}>More from Dashavatar of Emotions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                  {[1,2,3].map((i) => (
                    <div key={i}>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
                        <Image src={`/images/blog-${i}.png`} alt="Episode" fill style={{ objectFit: 'cover' }} />
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 600, color: '#75452F', lineHeight: '1.4' }}>The Kurma Within - Finding Stability</h4>
                      <p style={{ fontSize: '11px', color: '#8C8C8C', marginTop: '6px' }}>28 min</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

