'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Reusable Image Placeholder for premium feel
const ImagePlaceholder = ({ text, category }: { text?: string, category?: string }) => (
  <div style={{
    width: '100%',
    height: '100%',
    backgroundImage: 'linear-gradient(135deg, #EAE0D4 0%, #D8CABB 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    color: '#ffffffff',
    fontFamily: 'var(--font-roboto), sans-serif',
    fontSize: '14px',
    fontWeight: 500,
    letterSpacing: '0.05em'
  }}>
    {text || 'IMAGE PLACEHOLDER'}
    {category && (
      <span style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        backgroundColor: '#FFFFFF',
        color: '#272727',
        fontSize: '10px',
        fontFamily: 'var(--font-roboto)',
        padding: '4px 12px',
        borderRadius: '2px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 600,
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        {category}
      </span>
    )}
    {/* Optional play button for videos */}
    {text === 'VIDEO PLACEHOLDER' && (
      <div style={{
        position: 'absolute',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.2)',
        border: '2px solid #FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}>
        <div style={{
          width: 0,
          height: 0,
          borderStyle: 'solid',
          borderWidth: '10px 0 10px 16px',
          borderColor: 'transparent transparent transparent #FFFFFF',
          marginLeft: '4px'
        }} />
      </div>
    )}
  </div>
);

const categories = ['Emotional Wellness', 'Creativity', 'Midlife Blooms', 'Health', 'Lifestyle', 'Spiritual Insights'];

const popularPosts = [
  { slug: 'a-doll-essence-1', title: 'A-Doll-Essence or\nAdd-A-Lessons?', excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.', date: 'May 27, 2025', author: 'KARISHMA' },
  { slug: 'a-doll-essence-2', title: 'A-Doll-Essence or\nAdd-A-Lessons?', excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.', date: 'May 27, 2025', author: 'KARISHMA' },
  { slug: 'a-doll-essence-3', title: 'A-Doll-Essence or\nAdd-A-Lessons?', excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.', date: 'May 27, 2025', author: 'KARISHMA' },
  { slug: 'a-doll-essence-4', title: 'A-Doll-Essence or\nAdd-A-Lessons?', excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.', date: 'May 27, 2025', author: 'KARISHMA' },
];

const latestTextPosts = [
  { slug: 'emotional-intelligence-1', title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals', excerpt: 'It was 2008, and I was at the extreme burnout point of the matchstick. Frozen shoulder, hyperacidity, an H1Abc of 10.5' },
  { slug: 'emotional-intelligence-2', title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals', excerpt: 'It was 2008, and I was at the extreme burnout point of the matchstick. Frozen shoulder, hyperacidity, an H1Abc of 10.5' },
  { slug: 'emotional-intelligence-3', title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals', excerpt: 'It was 2008, and I was at the extreme burnout point of the matchstick. Frozen shoulder, hyperacidity, an H1Abc of 10.5' },
];

export default function BlogHPContent() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', paddingTop: '120px' }}>

      {/* 1. Hero Section Grid */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '60px 80px 20px', display: 'flex', gap: '64px' }}>
        {/* Left main hero */}
        <div style={{ flex: '1.4', position: 'relative', height: '620px', borderRadius: '8px', overflow: 'visible', paddingRight: '64px', borderRight: '1px solid #E5E7EB' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
            <Image
              src="/images/Rectangle 3.png"
              alt="Emotional Wellness"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          {/* Overlapping white card - Inner Architecture */}
          <div style={{
            position: 'absolute',
            bottom: '-140px',
            left: '40px',
            backgroundColor: '#FFFFFF',
            padding: '48px 56px',
            width: '85%',
            minHeight: '280px',
            borderRadius: '4px',
            boxShadow: '0 30px 70px rgba(0,0,0,0.1)',
            zIndex: 20
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                1 Days ago • By KARISHMA CHHATRAPATI
              </span>
              <span style={{ color: '#75452F', fontFamily: 'var(--font-roboto)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                SELF HELP
              </span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '48px', fontWeight: 400, color: '#272727', lineHeight: '1.15', marginBottom: '24px' }}>
              The Inner Architecture of<br />Emotional Wellness
            </h1>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', color: '#525252', lineHeight: '1.7', marginBottom: '40px', maxWidth: '90%' }}>
              White stone walls. Polished wooden windows. A grand entrance framed by flowering creepers that bloomed all year round.
            </p>
            {/* Pagination / Arrows */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ width: '40px', height: '2px', backgroundColor: '#272727' }} />
                <div style={{ width: '40px', height: '2px', backgroundColor: '#E5E7EB' }} />
                <div style={{ width: '40px', height: '2px', backgroundColor: '#E5E7EB' }} />
                <div style={{ width: '40px', height: '2px', backgroundColor: '#E5E7EB' }} />
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid #E5E7EB', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#272727' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                </button>
                <button style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid #272727', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#272727' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right side vertically stacked sidebar */}
        <div style={{ flex: '0.6', display: 'flex', flexDirection: 'column', gap: '48px', paddingLeft: '16px' }}>
          {[
            { cat: 'CAREERS', image: '/images/carrers.png', title: 'Are You Becoming by Default\nor by Design?', excerpt: 'An unsettling glimpse at the digitization of education.' },
            { cat: 'CHILDREN', image: '/images/childern.png', title: 'A-Doll-Essence or\nAdd-A-Lessons?', excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.' }
          ].map((item, i) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px' }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <span style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    backgroundColor: '#FFFFFF',
                    color: '#272727',
                    fontSize: '10px',
                    fontFamily: 'var(--font-roboto)',
                    padding: '6px 16px',
                    borderRadius: '99px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    {item.cat}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 600, color: '#272727', lineHeight: '1.25', marginBottom: '12px', whiteSpace: 'pre-line' }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-inria)', fontSize: '15px', color: '#525252', lineHeight: '1.6', marginBottom: '16px' }}>
                  {item.excerpt}
                </p>
                <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  May 27, 2025 • By KARISHMA
                </p>
              </div>
              {i < 1 && <div style={{ height: '1.5px', backgroundColor: '#E5E7EB', width: '100%', margin: '16px 0' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. Category Filter Tabs */}
      <div style={{
        borderTop: '0.5px solid rgba(117,69,47,0.2)',
        borderBottom: '0.5px solid rgba(117,69,47,0.2)',
        padding: '24px 64px',
        margin: '24px 0 64px'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '64px', flexWrap: 'wrap' }}>
          {categories.map((cat, i) => (
            <button
              key={cat}
              style={{
                padding: '10px 28px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-inria), Georgia, serif',
                fontSize: '16px',
                fontWeight: i === 1 ? 700 : 400,
                backgroundColor: i === 1 ? '#75452F' : 'transparent',
                color: i === 1 ? '#FFF9EE' : '#75452F', // Same text color as inactive by default in UI maybe, wait, matching UI: inactive is brown but regular weight.
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Most Popular Section */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 80px' }}>
        <div style={{ marginBottom: '48px' }}>
          <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#75452F', marginBottom: '8px', fontWeight: 600 }}>
            Top On The Week
          </p>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '42px', fontWeight: 600, color: '#272727' }}>
            Most Popular
          </h2>
        </div>

        {/* 2x2 Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '48px', marginBottom: '64px' }}>
          {popularPosts.map((post, i) => (
            <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'center', cursor: 'pointer' }}>
              <div style={{ width: '220px', height: '160px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                <ImagePlaceholder />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 600, color: '#272727', lineHeight: '1.2', marginBottom: '12px', whiteSpace: 'pre-line' }}>
                  {post.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.5', marginBottom: '16px' }}>
                  {post.excerpt}
                </p>
                <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {post.date} • By {post.author}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button style={{ backgroundColor: '#75452F', color: '#FFF9EE', fontFamily: 'var(--font-roboto)', fontSize: '14px', fontWeight: 600, padding: '14px 40px', borderRadius: '4px', border: 'none', cursor: 'pointer', letterSpacing: '0.05em' }}>
            See More
          </button>
        </div>
      </div>

      {/* 4. Latest Blogs Container */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 80px' }}>

        {/* Centered Heading with Lines */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '64px' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#75452F', opacity: 0.3 }}></div>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '48px', fontWeight: 600, color: '#75452F', margin: '0 40px' }}>
            Latest Blogs
          </h2>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#75452F', opacity: 0.3 }}></div>
        </div>

        {/* Split Layout */}
        <div style={{ display: 'flex', gap: '80px' }}>
          {/* Left Text Items */}
          <div style={{ width: '35%', display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {latestTextPosts.map((post, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '22px', fontWeight: 600, color: '#272727', lineHeight: '1.3', marginBottom: '16px', cursor: 'pointer' }}>
                  {post.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.6' }}>
                  {post.excerpt}
                </p>
                {i < latestTextPosts.length - 1 && (
                  <div style={{ height: '1px', backgroundColor: '#D4D4D4', marginTop: '40px' }} />
                )}
              </div>
            ))}
          </div>

          {/* Right Featured Item */}
          <div style={{ width: '65%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
            <div style={{ width: '100%', height: '420px', borderRadius: '4px', overflow: 'hidden', marginBottom: '32px' }}>
              <ImagePlaceholder />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px' }}>
              <span>2 Months ago • By KARISHMA</span>
              <span style={{ color: '#8C8C8C', fontWeight: 600 }}>MID-LIFE CRISIS</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '42px', fontWeight: 600, color: '#272727', lineHeight: '1.2', marginBottom: '20px' }}>
              Life Is a Game — But Have You<br />Forgotten How to Play?
            </h3>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', color: '#525252', lineHeight: '1.6' }}>
              What if the lessons we needed most weren't found in books, but on the game boards of our childhood? We rolled the dice, climbed ladders, tumbled down snakes, and laughed through it all.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Videos Section */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 80px' }}>

        {/* Centered Heading with Lines */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '80px' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#75452F', opacity: 0.3 }}></div>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '48px', fontWeight: 600, color: '#75452F', margin: '0 40px' }}>
            Videos
          </h2>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#75452F', opacity: 0.3 }}></div>
        </div>

        {/* Featured Video Card */}
        <div style={{ position: 'relative', width: '100%', height: '520px', marginBottom: '80px' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '4px', overflow: 'hidden' }}>
            <ImagePlaceholder text="VIDEO PLACEHOLDER" />
          </div>
          {/* Overlapping Bottom White Box */}
          <div style={{
            position: 'absolute',
            bottom: '-40px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#FFFFFF',
            width: '85%',
            textAlign: 'center',
            padding: '40px 48px',
            borderRadius: '4px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px' }}>
              <span>2D ago • Rashi Khanna in conversation with Karishma Chhatrapati</span>
              <span style={{ color: '#75452F', fontWeight: 600 }}>SELF HELP</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '36px', fontWeight: 400, color: '#272727', lineHeight: '1.2' }}>
              My Mottos: Wonder-Breathe-Wander:<br />The Karishma Chhatrapati
            </h3>
          </div>
        </div>

        {/* Split Bottom Videos Grid */}
        <div style={{ display: 'flex', gap: '64px', marginTop: '140px' }}>
          {/* Left Large Card */}
          <div style={{ width: '45%', cursor: 'pointer' }}>
            <div style={{ width: '100%', height: '380px', borderRadius: '4px', overflow: 'hidden', marginBottom: '24px' }}>
              <ImagePlaceholder text="VIDEO PLACEHOLDER" />
            </div>
            <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
              1 Hour ago • By Karishma
            </p>
            <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '32px', fontWeight: 600, color: '#272727', lineHeight: '1.2', marginBottom: '16px' }}>
              Dashavatara Of Emotions : Decoding Matsya
            </h3>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.6' }}>
              Dashavatara of Emotions is about exploring feelings through ancient stories. Through the ten avatars of Vishnu,
            </p>
          </div>

          {/* Right 2x2 Grid */}
          <div style={{ width: '55%', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px' }}>
            {[
              { title: 'Hear me speak at TedX Youth', date: '2 Months ago • By TedX' },
              { title: 'What is Choose Your Becoming?', date: '4 Days ago • By Karishma' },
              { title: 'Hear me speak at TedX Youth', date: '2 Months ago • By TedX' },
              { title: 'What is Choose Your Becoming?', date: '4 Days ago • By Karishma' }
            ].map((vid, i) => (
              <div key={i} style={{ cursor: 'pointer' }}>
                <div style={{ width: '100%', height: '200px', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px' }}>
                  <ImagePlaceholder text="VIDEO PLACEHOLDER" />
                </div>
                <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                  {vid.date}
                </p>
                <h4 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '20px', fontWeight: 600, color: '#272727', lineHeight: '1.3' }}>
                  {vid.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Newsletter Subscription
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 100px' }}>
        <div style={{
          backgroundColor: '#75452F',
          borderRadius: '4px',
          padding: '56px 80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 24px 48px rgba(117,69,47,0.15)'
        }}>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '38px', fontWeight: 400, color: '#FFF9EE', margin: 0 }}>
            Subscribe to the Newsletters
          </h2>
          <div style={{ display: 'flex', width: '45%', backgroundColor: '#FFFFFF', borderRadius: '4px', overflow: 'hidden' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                border: 'none',
                padding: '20px 24px',
                fontFamily: 'var(--font-roboto)',
                fontSize: '15px',
                outline: 'none',
                color: '#272727'
              }}
            />
            <button style={{
              backgroundColor: '#FAE0D2',
              color: '#75452F',
              border: 'none',
              padding: '0 32px',
              fontFamily: 'var(--font-roboto)',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '0.02em',
              transition: 'background-color 0.2s'
            }}>
              Subscribe Now
            </button>
          </div>
        </div>
      </div> */}

      {/* Adding a subtle gradient shadow for the bottom of the page similar to the mockup if needed, but standard layout looks clean */}
    </div>
  );
}
