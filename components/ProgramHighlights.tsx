import Image from 'next/image';

const highlights = [
  {
    image: '/images/highlight-3.png',
    label: 'Wonder',
    quote: 'Let curiosity crack open the self.',
  },
  {
    image: '/images/highlight-2.png',
    label: 'Breathe',
    quote: 'Inhale truth. Exhale the rest.',
  },
  {
    image: '/images/highlight-1.png',
    label: 'Wander',
    quote: 'Lose the path, find your becoming.',
  },
];

export default function ProgramHighlights() {
  return (
    <section
      style={{
        backgroundColor: '#FFFFFF', // Updated to flow seamlessly with the Hero section white background
        padding: '20px 64px 80px', // Reduced top padding to flow nicely from Hero
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section title */}
        <h2
          style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: '44px',
            fontWeight: 400,
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '16px', // Gap before subtitle
          }}
        >
          Our Guiding Principles
        </h2>

        {/* Subtitle appended from earlier layout revisions */}
        <p
          style={{
            fontFamily: 'var(--font-roboto), Arial, sans-serif',
            fontSize: '16px',
            fontWeight: 400,
            color: '#75452F',
            textAlign: 'center',
            marginBottom: '64px',
            opacity: 0.9,
          }}
        >
          Through words, I help you find the emotional meaning beneath the myth—and the myth living within you.
        </p>

        {/* Three circles */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '56px', // Increased gap scaling for larger layout
            flexWrap: 'wrap',
          }}
        >
          {highlights.map((h) => (
            <div
              key={h.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '24px',
              }}
            >
              {/* Circle image */}
              <div
                style={{
                  width: '320px', // Increased bounds exactly matching the screenshot ratio
                  height: '320px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  position: 'relative',
                  flexShrink: 0,
                  boxShadow: '0 12px 36px rgba(117,69,47,0.1)' // Optional slight depth to make images pop cleanly
                }}
              >
                <Image
                  src={h.image}
                  alt={h.label}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>

              {/* Text Block Label */}
              <div style={{ textAlign: 'center' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-inria), Georgia, serif',
                    fontSize: '36px',
                    fontWeight: 400,
                    color: '#75452F',
                    marginBottom: '8px',
                  }}
                >
                  {h.label}
                </p>

                {/* Quote */}
                <p
                  style={{
                    fontFamily: 'var(--font-roboto), Arial, sans-serif',
                    fontSize: '14px',
                    fontWeight: 400,
                    color: '#75452F',
                    opacity: 0.8,
                    textAlign: 'center',
                    lineHeight: '1.5',
                  }}
                >
                  {h.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
