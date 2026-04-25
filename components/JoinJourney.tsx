export default function JoinJourney() {
  return (
    <section style={{ backgroundColor: '#FFF9EE', padding: '0 64px 80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          style={{
            background: 'linear-gradient(180deg, rgba(117, 69, 47, 1) 0%, rgba(168, 111, 80, 1) 100%)',
            borderRadius: '24px',
            padding: '0',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
          }}
        >
          {/* Decorative blur circles */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: '150px',
              width: '256px',
              height: '256px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              filter: 'blur(128px)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '80px',
              right: '0',
              width: '256px',
              height: '256px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              filter: 'blur(128px)',
              pointerEvents: 'none',
            }}
          />

          {/* Content */}
          <div
            style={{
              padding: '48px 24px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {/* Podcast icon placeholder */}
            <div style={{ marginBottom: '16px', opacity: 0.8 }}>
              <svg width="47" height="47" viewBox="0 0 47 47" fill="none">
                <rect width="47" height="47" rx="8" fill="rgba(255,255,255,0.15)" />
                <circle cx="23.5" cy="20" r="8" stroke="white" strokeWidth="2" fill="none" />
                <path d="M15 28c0 0 3 6 8.5 6s8.5-6 8.5-6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="23.5" y1="34" x2="23.5" y2="38" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="19" y1="38" x2="28" y2="38" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-inria), Georgia, serif',
                fontSize: '35px',
                fontWeight: 400,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: '1.13',
                marginBottom: '20px',
              }}
            >
              Join the Journey
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-roboto), Arial, sans-serif',
                fontSize: '17px',
                fontWeight: 400,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: '1.55',
                maxWidth: '345px',
                marginBottom: '36px',
                opacity: 0.9,
              }}
            >
              Subscribe to receive weekly reflections, new podcast episodes, and invitations to workshops and events.
            </p>

            {/* Subscribe button */}
            <button
              style={{
                backgroundColor: '#FFFFFF',
                color: '#75452F',
                fontFamily: 'var(--font-roboto), Arial, sans-serif',
                fontSize: '12px',
                fontWeight: 400,
                padding: '12px 48px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.02em',
                marginBottom: '60px',
                boxShadow: '0px 6px 8px -4px rgba(0,0,0,0.1), 0px 15px 19px -4px rgba(0,0,0,0.1)',
              }}
            >
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
