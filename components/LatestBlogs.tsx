'use client';

import Image from 'next/image';

const mainBlogs = [
  {
    image: '/images/blog-1.png',
    title: 'The Inner Architecture\nof Emotional Wellness',
    excerpt: 'A guide to building your emotional structure\nfrom the inside out.',
    date: 'May 27, 2022',
    category: 'Parenting',
  },
  {
    image: '/images/blog-2.png',
    title: 'The Emotional Miseducation\nof Children',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur\nadipiscing elit. Etiam eget varius justo',
    date: 'May 27, 2022',
    category: 'Self Help',
  },
  {
    image: '/images/blog-3.png',
    title: 'You Are the Canvas,\nNot the Onion',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur\nadipiscing elit. Etiam eget varius justo. Donec diam ante, facilisis vitae porttitor',
    date: 'May 27, 2022',
    category: 'Personal Growth',
  },
  {
    image: '/images/blog-4.png',
    title: "The Obstacle Isn't in the Way\n— It Is the Way",
    excerpt: 'Lorem ipsum dolor sit amet, consectetur\nadipiscing elit. Etiam eget varius justo. Donec diam ante, facilisis vitae porttitor',
    date: 'May 27, 2022',
    category: 'Career Development',
  },
];

const categoryBlogs = [
  { image: '/images/blog-sidebar.png', title: 'You Are the Canvas,\nNot the Onion', category: 'Latest in Parenting' },
  { image: '/images/blog-sidebar.png', title: 'You Are the Canvas,\nNot the Onion', category: 'Latest in Parenting' },
  { image: '/images/blog-sidebar.png', title: 'You Are the Canvas,\nNot the Onion', category: 'Latest in Parenting' },
  { image: '/images/blog-sidebar.png', title: 'You Are the Canvas,\nNot the Onion', category: 'Latest in Parenting' },
];

export default function LatestBlogs() {
  return (
    <section style={{ 
      backgroundColor: '#FFF9EE', 
      padding: '80px 0 0', 
      width: '100%', 
      overflow: 'hidden',
      marginTop: '-120px',
      position: 'relative',
      zIndex: 20
    }}>

      {/* Blog Container */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '42px', fontWeight: 600, color: '#75452F', marginBottom: '16px' }}>
            Latest Blogs
          </h2>
          <p style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '20px', color: '#75452F', opacity: 0.8 }}>
            Reflections on self-discovery, mythic truths, and modern emotions.
          </p>
        </div>

        {/* Top 2 Columns Section */}
        <div style={{ display: 'flex', gap: '64px', marginBottom: '100px' }}>

          {/* Main Blogs Column */}
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {mainBlogs.map((blog, i) => (
              <div key={i}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                  <div style={{ width: '280px', height: '190px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
                    <Image src={blog.image} alt="blog cover" fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 600, color: '#75452F', lineHeight: '1.2', marginBottom: '12px', whiteSpace: 'pre-line' }}>
                      {blog.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '16px', color: '#6B7280', lineHeight: '1.5', marginBottom: '16px', whiteSpace: 'pre-line' }}>
                      {blog.excerpt}
                    </p>
                    <p style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '13px', color: '#9CA3AF' }}>
                      {blog.date} • {blog.category}
                    </p>
                  </div>
                </div>
                {i < mainBlogs.length - 1 && <div style={{ height: '1px', backgroundColor: '#E5E7EB', marginTop: '32px' }} />}
              </div>
            ))}
          </div>

          {/* Sidebar Cards Column */}
          <div style={{ width: '380px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Card 1: Daily Practice */}
            <div style={{
              background: 'linear-gradient(180deg, #FEF8E7 0%, #FFF9EE 100%)',
              padding: '40px 32px',
              borderRadius: '16px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)'
            }}>
              {/* Heart icon + small text */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: '#75452F' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78v0z" /></svg>
                <span style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Daily Practice</span>
              </div>
              <h4 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '32px', fontWeight: 400, color: '#75452F', lineHeight: '1.1', marginBottom: '16px' }}>What are you<br />grateful for today?</h4>
              <p style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '14px', color: '#75452F', opacity: 0.8, marginBottom: '32px' }}>Take a moment to acknowledge one small blessing.</p>
              <button style={{ backgroundColor: '#75452F', color: '#FFF9EE', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '13px', fontWeight: 500, padding: '12px 24px', borderRadius: '24px', border: 'none', cursor: 'pointer', width: '60%', textAlign: 'left' }}>Reflect & Journal</button>
            </div>

            {/* Card 2: Join the Journey */}
            <div style={{ background: 'linear-gradient(180deg, #75452F 0%, #A86F50 100%)', padding: '64px 32px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 10px 30px rgba(117,69,47,0.15)' }}>
              {/* Sparkle icon */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', color: '#FFF9EE' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C12 2 12 10 18 12C12 14 12 22 12 22C12 22 12 14 6 12C12 10 12 2 12 2Z" fill="currentColor" />
                  <path d="M19 4C19 4 19 7 22 8C19 9 19 12 19 12C19 12 19 9 16 8C19 7 19 4 19 4Z" fill="currentColor" />
                </svg>
              </div>
              <h4 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '36px', fontWeight: 400, color: '#FFF9EE', lineHeight: '1.1', marginBottom: '16px' }}>Join the Journey</h4>
              <p style={{ fontFamily: 'var(--font-roboto), sans-serif', fontSize: '15px', color: '#FFF9EE', opacity: 0.9, lineHeight: '1.6', marginBottom: '40px' }}>Subscribe to receive weekly reflections, new podcast episodes, and invitations to workshops and events.</p>
              <button style={{ backgroundColor: '#FFF9EE', color: '#75452F', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '14px', fontWeight: 600, padding: '14px 28px', borderRadius: '24px', border: 'none', cursor: 'pointer' }}>Subscribe to Newsletter</button>
            </div>

          </div>
        </div>

        {/* Divider with Category Text */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '48px', gap: '24px' }}>
          <div style={{ width: '40px', backgroundColor: '#D1D5DB', height: '1px' }} />
          <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '28px', color: '#75452F', fontWeight: 600, whiteSpace: 'nowrap' }}>Latest From Every Category</h3>
          <div style={{ flex: 1, backgroundColor: '#D1D5DB', height: '1px' }} />
        </div>

        {/* 4 Column Category Blogs Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '80px' }}>
          {categoryBlogs.map((blog, i) => (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column', padding: '0 24px',
              borderRight: i !== categoryBlogs.length - 1 ? '1px solid #E5E7EB' : 'none',
              borderLeft: i === 0 ? 'none' : 'none'
            }}>
              <div style={{ width: '100%', aspectRatio: '4/5', borderRadius: '12px', overflow: 'hidden', position: 'relative', marginBottom: '24px' }}>
                <Image src={blog.image} alt={blog.title} fill style={{ objectFit: 'cover' }} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '22px', fontWeight: 600, color: '#272727', lineHeight: '1.2', marginBottom: '12px', whiteSpace: 'pre-line' }}>{blog.title}</h4>
              <p style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '14px', color: '#8C8C8C' }}>{blog.category}</p>
            </div>
          ))}
        </div>

        {/* Explore Blogs Button precisely intersecting the horizontal line */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: '80px' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 'calc(50% - 40px)', transform: 'translateY(-50%)', height: '1px', backgroundColor: '#D1D5DB', zIndex: 0 }} />
          <button style={{ position: 'relative', top: '-40px', zIndex: 1, backgroundColor: '#75452F', color: '#FFF9EE', fontFamily: 'var(--font-roboto), sans-serif', fontSize: '15px', fontWeight: 600, padding: '12px 32px', borderRadius: '4px', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(117,69,47,0.15)' }}>
            Explore Blogs
          </button>
        </div>

      </div>
    </section>
  );
}
