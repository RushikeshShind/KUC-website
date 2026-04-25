'use client';

import React from 'react';

const CHAPTERS = ['00', '01', '02', '03', '04'];

export default function ChapterNav({
  current,
  onGo,
}: {
  current: number;
  onGo: (i: number) => void;
}) {
  return (
    <div className="fixed left-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-start">
      {/* Top vertical line */}
      <div
        style={{ width: 1, height: 48, background: 'rgba(255,255,255,0.22)', marginLeft: 3 }}
      />

      {CHAPTERS.map((ch, i) => (
        <div key={i} className="flex items-center" style={{ height: 36 }}>
          <button
            onClick={() => onGo(i)}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              border: '1.5px solid rgba(255,255,255,0.45)',
              background: current === i ? 'rgba(255,255,255,0.88)' : 'transparent',
              cursor: 'pointer',
              flexShrink: 0,
              transform: current === i ? 'scale(1.35)' : 'scale(1)',
              transition: 'all 0.3s ease',
              outline: 'none',
            }}
            aria-label={`Chapter ${ch}`}
          />
          {/* Active label — brown pill */}
          {current === i && (
            <span
              style={{
                marginLeft: 10,
                background: 'rgba(80, 30, 10, 0.75)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 4,
                padding: '2px 8px',
                fontSize: '0.6rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.85)',
                fontFamily: 'var(--font-inria), Georgia, serif',
                whiteSpace: 'nowrap',
              }}
            >
              Chapter {ch}
            </span>
          )}
        </div>
      ))}

      {/* Bottom vertical line */}
      <div
        style={{ width: 1, height: 48, background: 'rgba(255,255,255,0.22)', marginLeft: 3 }}
      />
    </div>
  );
}
