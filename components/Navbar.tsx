'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Podcasts', href: '/podcasts' },
  { label: 'Books', href: '/books' },
  { label: 'Media & Events', href: '/media' },
  { label: 'Contact Me', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        backgroundColor: '#FFF9EE',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 48px',
        borderBottom: '1px solid rgba(117, 69, 47, 0.08)',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <Image
          src="/kuclogo.png"
          alt="Karishma Chhatrapati"
          width={60}
          height={60}
          style={{ objectFit: 'contain' }}
          priority
        />
      </Link>

      {/* Nav links */}
      <ul style={{ display: 'flex', alignItems: 'center', gap: 36, listStyle: 'none', margin: 0, padding: 0 }}>
        {navLinks.map(({ label, href }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <li key={label}>
              <Link
                href={href}
                style={{
                  color: '#75452F',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 400,
                  letterSpacing: '0.01em',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-inria), Georgia, serif',
                  padding: isActive ? '0.28rem 0.9rem' : '0.28rem 0',
                  borderRadius: isActive ? 999 : 0,
                  backgroundColor: isActive ? '#F9EED8' : 'transparent',
                  display: 'inline-block',
                  transition: 'opacity 0.2s',
                }}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Subscribe button */}
      <Link
        href="/contact"
        style={{
          backgroundColor: '#75452F',
          color: '#FFF9EE',
          fontFamily: 'var(--font-inria), Georgia, serif',
          fontSize: '0.85rem',
          fontWeight: 400,
          padding: '8px 22px',
          borderRadius: '4px',
          textDecoration: 'none',
          display: 'inline-block',
          transition: 'opacity 0.2s',
        }}
      >
        Subscribe
      </Link>
    </nav>
  );
}
