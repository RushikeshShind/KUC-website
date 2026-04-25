'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const workshops = [
  {
    category: 'Intensive Workshop',
    title: 'Mythology & Self-Discovery Workshop',
    date: 'December 2024',
    location: 'Mumbai, India',
    capacity: '20 people',
    desc: 'A transformative 3-day journey into your inner world.',
    image: '/images/blog-1.png'
  },
  {
    category: 'Monthly Workshop',
    title: 'Gratitude & Reflection Practice',
    date: 'Ongoing - Monthly',
    location: 'Online',
    capacity: 'Unlimited',
    desc: 'Monthly online workshop for cultivating daily mindfulness.',
    image: '/images/blog-2.png'
  },
  {
    category: 'Workshop',
    title: 'The Art of Emotional Alchemy',
    date: 'January 2025',
    location: 'Delhi, India',
    capacity: '15 people',
    desc: 'Transform your relationship with difficult emotions.',
    image: '/images/latestesp.png'
  }
];

const events = [
  {
    category: 'Book Launch',
    title: 'Book Launch: Gambles of the Heart',
    date: 'January 2025',
    location: 'Delhi, India',
    desc: 'Celebrating the launch of my new book on emotional wisdom.',
    image: '/images/blog-3.png'
  },
  {
    category: 'Retreat',
    title: 'Annual Retreat: Journey to Self',
    date: 'March 2025',
    location: 'Rishikesh, India',
    capacity: '15 people',
    desc: '5-day immersive retreat in the Himalayas.',
    image: '/images/blog-4.png'
  },
  {
    category: 'Book Reading',
    title: 'Mythology & Mental Health Conference',
    date: 'February 2025',
    location: 'Bangalore, India',
    desc: 'Keynote speaker at international conference.',
    image: '/images/blog-2.png'
  }
];

const press = [
  {
    source: 'VOGUE',
    title: 'Decoding Ancient Wisdom for Modern Minds',
    publication: 'Spiritual Living Magazine',
    desc: 'An in-depth conversation about mythology and modern self-discovery.',
    image: '/images/blog-1.png'
  },
  {
    source: 'PINKVILLA',
    title: "Finding Resilience Through Life's Challenges",
    publication: 'The Mindful Life Podcast',
    desc: 'Discussing resilience, diabetes, and finding meaning in challenges.',
    image: '/images/blog-2.png'
  },
  {
    source: 'Bombay Times',
    title: 'The Inner Dashavatar: Ten Avatars Within',
    publication: 'TEDx Mumbai',
    desc: 'Exploring the ten avatars within each of us.',
    image: '/images/latestesp.png'
  }
];

export default function MediaContent() {
  const [activeTab, setActiveTab] = useState<'workshops' | 'media'>('workshops');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  return (
    <div style={{ backgroundColor: '#FFF9EE', minHeight: '100vh' }}>
      
      {/* 1. Header Section */}
      <div style={{ position: 'relative', width: '100%', height: '520px' }}>
        <Image 
          src="/images/media.png" 
          alt="Media & Events" 
          fill 
          style={{ objectFit: 'cover' }} 
          priority 
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.3)' }} />
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 20px'
        }}>
          <h1 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '72px', fontWeight: 600, color: '#FFFFFF', marginBottom: '20px' }}>
            Media & Events
          </h1>
          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', color: '#FFFFFF', opacity: 0.9, maxWidth: '600px' }}>
            Features, workshops, and gatherings on the journey of self-discovery
          </p>
        </div>

        {/* Tab Switcher Floating */}
        <div style={{
          position: 'absolute',
          bottom: '-36px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          padding: '8px',
          display: 'flex',
          gap: '8px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          zIndex: 10,
          width: '100%',
          maxWidth: '520px'
        }}>
          <button 
            onClick={() => setActiveTab('workshops')}
            style={{
              flex: 1,
              padding: '16px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: activeTab === 'workshops' ? '#75452F' : 'transparent',
              color: activeTab === 'workshops' ? '#FFFFFF' : '#75452F',
              fontFamily: 'var(--font-robot)',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'all 0.3s'
            }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V6.5A2.5 2.5 0 0 0 17.5 4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M6.5 17h13"/></svg>
            Workshops & Events
          </button>
          <button 
            onClick={() => setActiveTab('media')}
            style={{
              flex: 1,
              padding: '16px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: activeTab === 'media' ? '#75452F' : 'transparent',
              color: activeTab === 'media' ? '#FFFFFF' : '#75452F',
              fontFamily: 'var(--font-robot)',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'all 0.3s'
            }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            Media Coverage
          </button>
        </div>
      </div>

      <div style={{ paddingTop: '100px' }}>
        {activeTab === 'workshops' ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 100px' }}>
            {/* Workshops Header */}
            <div style={{ marginBottom: '64px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <h2 style={{ fontFamily: 'var(--font-inria)', fontSize: '32px', fontWeight: 600, color: '#75452F' }}>Workshops</h2>
              </div>
              <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#8C8C8C' }}>Transformative experiences for deep self-discovery and personal growth</p>
            </div>

            {/* Workshops Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '100px' }}>
              {workshops.map((w, i) => (
                <div key={i} onClick={() => setSelectedEvent(w)} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <div style={{ position: 'relative', width: '100%', height: '240px' }}>
                    <Image src={w.image} alt={w.title} fill style={{ objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: 'rgba(255,255,255,0.9)', color: '#75452F', fontSize: '10px', fontWeight: 700, padding: '6px 12px', borderRadius: '99px' }}>{w.category}</span>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', color: '#8C8C8C', fontSize: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>📅 {w.date}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>📍 {w.location}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', fontWeight: 600, color: '#272727', marginBottom: '12px', lineHeight: '1.3' }}>{w.title}</h3>
                    <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#525252', marginBottom: '24px' }}>{w.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F3F4F6', paddingTop: '20px' }}>
                      <span style={{ fontSize: '12px', color: '#8C8C8C' }}>👥 {w.capacity}</span>
                      <span style={{ color: '#75452F', fontSize: '13px', fontWeight: 600 }}>Learn More →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ height: '1px', backgroundColor: '#E5E7EB', width: '100%', marginBottom: '100px', display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E5E7EB', marginTop: '-4px' }} />
            </div>

            {/* Events Header */}
            <div style={{ marginBottom: '64px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                <h2 style={{ fontFamily: 'var(--font-inria)', fontSize: '32px', fontWeight: 600, color: '#75452F' }}>Events</h2>
              </div>
              <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#8C8C8C' }}>Upcoming gatherings, launches, and special occasions</p>
            </div>

            {/* Events Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
              {events.map((e, i) => (
                <div key={i} onClick={() => setSelectedEvent(e)} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <div style={{ position: 'relative', width: '100%', height: '320px' }}>
                    <Image src={e.image} alt={e.title} fill style={{ objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: 'rgba(255,255,255,0.9)', color: '#75452F', fontSize: '10px', fontWeight: 700, padding: '6px 12px', borderRadius: '99px' }}>{e.category}</span>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', color: '#8C8C8C', fontSize: '12px' }}>
                      <span>📅 {e.date}</span>
                      <span>📍 {e.location}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', fontWeight: 600, color: '#272727', marginBottom: '12px' }}>{e.title}</h3>
                    <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#525252', marginBottom: '24px' }}>{e.desc}</p>
                    <span style={{ color: '#75452F', fontSize: '13px', fontWeight: 600 }}>Learn More →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 100px' }}>
            {/* Featured In */}
            <div style={{ textAlign: 'center', marginBottom: '120px' }}>
              <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', fontWeight: 700, color: '#8C8C8C', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '48px' }}>Featured In</p>
              <div style={{ position: 'relative', width: '100%', height: '80px' }}>
                <Image src="/images/seuue.png" alt="Logos" fill style={{ objectFit: 'contain' }} />
              </div>
            </div>

            <h2 style={{ fontFamily: 'var(--font-inria)', fontSize: '56px', fontWeight: 600, color: '#75452F', textAlign: 'center', marginBottom: '16px' }}>In the Press</h2>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', color: '#8C8C8C', textAlign: 'center', marginBottom: '80px' }}>Recent features and coverage</p>

            {/* Press Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
              {press.map((p, i) => (
                <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 30px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
                  <div style={{ position: 'relative', width: '100%', height: '240px' }}>
                    <Image src={p.image} alt={p.title} fill style={{ objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: '16px', left: '16px', backgroundColor: '#FFFFFF', padding: '12px 24px', borderRadius: '4px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
                      <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '16px', fontWeight: 800, color: '#75452F', letterSpacing: '0.05em' }}>{p.source}</span>
                    </div>
                  </div>
                  <div style={{ padding: '32px' }}>
                    <h3 style={{ fontFamily: 'var(--font-inria)', fontSize: '20px', fontWeight: 600, color: '#272727', marginBottom: '12px', lineHeight: '1.3' }}>{p.title}</h3>
                    <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '13px', color: '#8C8C8C', marginBottom: '16px' }}>{p.publication}</p>
                    <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#525252', lineHeight: '1.6' }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Popup Modal (Similar to Podcast) */}
      {selectedEvent && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(12px)',
          padding: '40px'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1000px',
            backgroundColor: '#FFF9EE',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 50px 100px rgba(0,0,0,0.3)'
          }}>
            <button 
              onClick={() => setSelectedEvent(null)}
              style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 10, backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#75452F" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>

            <div style={{ position: 'relative', width: '100%', height: '400px' }}>
              <Image src={selectedEvent.image} alt={selectedEvent.title} fill style={{ objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }} />
              <div style={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px' }}>
                <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFF', fontSize: '10px', padding: '6px 12px', borderRadius: '4px', backdropFilter: 'blur(4px)', textTransform: 'uppercase', marginBottom: '16px', display: 'inline-block' }}>{selectedEvent.category}</span>
                <h2 style={{ fontFamily: 'var(--font-inria)', fontSize: '42px', fontWeight: 600, color: '#FFFFFF' }}>{selectedEvent.title}</h2>
              </div>
            </div>

            <div style={{ padding: '40px' }}>
              <div style={{ display: 'flex', gap: '40px', marginBottom: '40px', borderBottom: '1px solid #E5E7EB', paddingBottom: '32px' }}>
                <div>
                  <p style={{ fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', marginBottom: '4px' }}>Date</p>
                  <p style={{ fontWeight: 600, color: '#75452F' }}>{selectedEvent.date}</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', marginBottom: '4px' }}>Location</p>
                  <p style={{ fontWeight: 600, color: '#75452F' }}>{selectedEvent.location}</p>
                </div>
                {selectedEvent.capacity && (
                  <div>
                    <p style={{ fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', marginBottom: '4px' }}>Capacity</p>
                    <p style={{ fontWeight: 600, color: '#75452F' }}>{selectedEvent.capacity}</p>
                  </div>
                )}
              </div>

              <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.8', marginBottom: '40px' }}>
                Join me for an immersive experience where we'll explore mythological archetypes as mirrors to understand our emotional patterns. Through storytelling, journaling exercises, and group discussions, we'll explore the Dashavatar framework and what it reveals about our personal journeys. This is a transformative opportunity for reflection and growth in a safe, supportive environment.
              </p>

              <button style={{
                backgroundColor: '#8C5E45', color: '#FFFFFF',
                fontFamily: 'var(--font-roboto)', fontSize: '15px', fontWeight: 600,
                padding: '16px 40px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '12px'
              }}>
                Visit Event Page <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
