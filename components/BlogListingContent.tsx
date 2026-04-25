'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const topics = [
  'Self Help', 'Maa Durga', 'Mythology', 'Bhagvad Gita',
  'Parenting', 'Emotional Wellness', 'Energy', 'Mid Life Crisis',
  'Finances', 'Sports', 'Women Empowerment', 'Studies',
];

const sortOptions = ['Most Recent', 'Most Popular', 'Oldest'];

const allPosts = [
  {
    slug: 'inner-architecture',
    title: 'The Inner Architecture of Emotional Wellness',
    excerpt: 'What if the lessons we needed most weren\'t found in books, but on the game boards of our childhood?',
    date: 'March 24, 2025',
    author: 'Karishma Chhatrapati',
    category: 'CHILDREN',
    comments: 174,
    image: '/images/blog-1.png',
  },
  {
    slug: 'life-is-a-game',
    title: 'Life Is a Game — But Have You Forgotten How to Play?',
    excerpt: 'What if the lessons we needed most weren\'t found in books, but on the game boards of our childhood? We rolled the dice, climbed ladders, tumbled down snakes, and laughed through it all.',
    date: 'May 27, 2025',
    author: 'KARISHMA',
    category: 'SELF HELP',
    comments: 0,
    image: '/images/blog-2.png',
  },
  {
    slug: 'embracing-change',
    title: 'Embracing Change — The Art of Adapting',
    excerpt: 'Life is a constant evolution. Just as we adapt to the changing seasons, we must learn to embrace the shifts in our lives.',
    date: 'May 27, 2025',
    author: 'KARISHMA',
    category: 'PERSONAL GROWTH',
    comments: 0,
    image: '/images/blog-3.png',
  },
  {
    slug: 'chasing-dreams',
    title: 'Chasing Dreams — The Journey Within',
    excerpt: 'Every dream starts as a whisper in the heart. It\'s a call to adventure, a challenge to step outside our comfort zones.',
    date: 'May 27, 2025',
    author: 'KARISHMA',
    category: 'INSPIRATION',
    comments: 0,
    image: '/images/blog-4.png',
  },
  {
    slug: 'emotional-intelligence',
    title: 'How Emotional Intelligence Helps, And Emotional Wellness Heals',
    excerpt: 'It was 2008, and I was at the extreme burnout point of the matchstick. Frozen shoulder, hyperacidity, an H1Abc of 10.5',
    date: '2 Months ago',
    author: 'KARISHMA',
    category: 'SELF HELP',
    comments: 0,
    image: '/images/blog-sidebar.png',
  },
  {
    slug: 'a-doll-essence',
    title: 'A-Doll-Essence or Add-A-Lessons?',
    excerpt: 'I saw adolescence as a time when the lingering glow of childhood hadn\'t yet dimmed.',
    date: '21 May, 2025',
    author: 'KARISHMA',
    category: 'RESILIENCE',
    comments: 0,
    image: '/images/blog-1.png',
  },
];

export default function BlogListingContent() {
  const [activeTopic, setActiveTopic] = useState('');
  const [sortBy, setSortBy] = useState('Most Recent');

  return (
    <div style={{ backgroundColor: '#FFF9EE', paddingTop: '80px' }}>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          height: '320px',
          overflow: 'hidden',
        }}
      >
        <Image src="/images/blog-listing-full.png" alt="Blog listing" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} priority />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '52px', fontWeight: 700, color: '#FFF9EE', textAlign: 'center', marginBottom: '12px' }}>
            Chasing Dreams
          </h1>
          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '22px', color: 'rgba(255,255,255,0.85)', textAlign: 'center' }}>
            The Journey Within
          </p>
          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '15px', color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
            Every dream starts as a whisper in the heart
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 64px 80px', display: 'flex', gap: '48px' }}>
        {/* Main content */}
        <div style={{ flex: 1 }}>
          {/* Sort + count bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '14px', color: '#75452F' }}>
              All Posts
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#8C8C8C' }}>Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  fontFamily: 'var(--font-roboto)', fontSize: '12px',
                  border: '1px solid #D4D4D4', borderRadius: '4px',
                  padding: '4px 8px', backgroundColor: '#FFF9EE',
                  color: '#75452F', cursor: 'pointer',
                }}
              >
                {sortOptions.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Blog cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {allPosts.map((post, i) => (
              <div key={post.slug}>
                <Link href={`/blogs/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ display: 'flex', gap: '24px', padding: '28px 0', cursor: 'pointer' }}>
                    <div style={{ position: 'relative', width: '280px', height: '200px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                      <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                        <span style={{
                          fontFamily: 'var(--font-roboto)', fontSize: '10px',
                          letterSpacing: '0.1em', textTransform: 'uppercase',
                          color: 'rgba(117,69,47,0.7)', fontWeight: 400,
                        }}>
                          {post.category}
                        </span>
                        {post.comments > 0 && (
                          <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#8C8C8C' }}>
                            {post.comments} Comments
                          </span>
                        )}
                      </div>
                      <h3 style={{
                        fontFamily: 'var(--font-inria), Georgia, serif',
                        fontSize: '24px', fontWeight: 700,
                        color: '#272727', lineHeight: '1.25',
                        marginBottom: '12px',
                      }}>
                        {post.title}
                      </h3>
                      <p style={{
                        fontFamily: 'var(--font-inria)', fontSize: '15px',
                        color: '#525252', lineHeight: '1.65',
                        marginBottom: '16px',
                      }}>
                        {post.excerpt}
                      </p>
                      <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#8C8C8C' }}>
                        {post.date} • By {post.author}
                      </p>
                    </div>
                  </div>
                </Link>
                {i < allPosts.length - 1 && <div style={{ height: '1px', backgroundColor: '#D4D4D4' }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ width: '300px', flexShrink: 0 }}>
          {/* Newsletter */}
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(117,69,47,1) 0%, rgba(168,111,80,1) 100%)',
              borderRadius: '12px',
              padding: '28px 24px',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', fontWeight: 700, color: '#FFF9EE', marginBottom: '16px' }}>
              Subscribe now
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%', padding: '10px 14px',
                borderRadius: '4px', border: 'none',
                fontFamily: 'var(--font-roboto)', fontSize: '13px',
                marginBottom: '10px', outline: 'none',
              }}
            />
            <button style={{
              width: '100%', padding: '10px', borderRadius: '4px',
              backgroundColor: '#FFF9EE', color: '#75452F',
              fontFamily: 'var(--font-inria)', fontSize: '14px',
              fontWeight: 700, border: 'none', cursor: 'pointer',
            }}>
              Subscribe Now
            </button>
          </div>

          {/* Topics */}
          <div>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 700, color: '#272727', marginBottom: '16px' }}>
              Select Topics of Interest
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {topics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setActiveTopic(activeTopic === topic ? '' : topic)}
                  style={{
                    padding: '6px 14px', borderRadius: '20px',
                    border: '1px solid rgba(117,69,47,0.3)',
                    backgroundColor: activeTopic === topic ? '#75452F' : 'transparent',
                    color: activeTopic === topic ? '#FFF9EE' : '#75452F',
                    fontFamily: 'var(--font-inria)', fontSize: '13px',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
