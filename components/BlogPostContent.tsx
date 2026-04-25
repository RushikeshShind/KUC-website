import Image from 'next/image';
import Link from 'next/link';

const relatedPosts = [
  { slug: 'embracing-change', title: 'Embracing Change — The Art of Adapting', category: 'Personal Growth', image: '/images/blog-2.png' },
  { slug: 'chasing-dreams', title: 'Chasing Dreams — The Journey Within', category: 'Inspiration', image: '/images/blog-3.png' },
  { slug: 'inner-architecture', title: 'The Obstacle Isn\'t in the Way — It Is the Way', category: 'Career', image: '/images/blog-4.png' },
];

export default function BlogPostContent() {
  return (
    <div style={{ backgroundColor: '#FFF9EE', paddingTop: '80px' }}>
      {/* Hero image */}
      <div style={{ position: 'relative', width: '100%', height: '560px', overflow: 'hidden' }}>
        <Image src="/images/blog-1.png" alt="Blog post" fill style={{ objectFit: 'cover', objectPosition: 'center' }} priority />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(255,249,238,1) 100%)' }} />
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 64px 80px', display: 'flex', gap: '64px' }}>
        {/* Main article */}
        <article style={{ flex: 1, maxWidth: '760px' }}>
          {/* Meta */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', marginTop: '-32px', position: 'relative', zIndex: 1 }}>
            <span style={{
              backgroundColor: 'rgba(117,69,47,0.15)',
              color: '#75452F',
              fontFamily: 'var(--font-roboto)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 12px',
              borderRadius: '4px',
            }}>
              SELF HELP
            </span>
            <span style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#8C8C8C' }}>
              1 Day ago • By KARISHMA CHHATRAPATI
            </span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-inria), Georgia, serif',
            fontSize: 'clamp(32px, 3vw, 48px)',
            fontWeight: 700,
            color: '#272727',
            lineHeight: '1.15',
            marginBottom: '24px',
          }}>
            Life Is a Game — But Have You Forgotten How to Play?
          </h1>

          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '18px', fontWeight: 400, color: '#525252', lineHeight: '1.7', marginBottom: '28px' }}>
            What if the lessons we needed most weren&apos;t found in books, but on the game boards of our childhood?
            We rolled the dice, climbed ladders, tumbled down snakes, and laughed through it all. But somewhere along
            the way, we stopped playing — and started gripping life too tightly.
          </p>

          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.8', marginBottom: '24px' }}>
            For me, it was monsoon afternoons sprawled on the living room floor, coloured Ludo tokens in hand, waiting
            for that lucky roll of six. My sister and I would whoop and groan with each throw of the dice, the rain
            tapping on the windows as an impatient audience. Summer vacations smelled of newsprint and pencil lead as
            we huddled over crossword puzzles at my grandparents&apos; dining table, minds racing to fill in the blanks
            before the ice cream melted. And who could forget the high-stakes Monopoly nights?
          </p>

          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.8', marginBottom: '24px' }}>
            Paper money scattered, heartbeats quickening each time someone neared &quot;GO,&quot; and the inevitable playful
            squabble when the banker (always my cousin) tried sneaking an extra $500 bill under the table. These
            childhood games weren&apos;t just pastimes; they were a tapestry of emotions, little dramas unfolding on
            cardboard stages, teaching us about victory, defeat, and everything in between.
          </p>

          {/* Pull quote */}
          <blockquote style={{
            borderLeft: '3px solid #75452F',
            paddingLeft: '24px',
            margin: '40px 0',
          }}>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '22px', fontStyle: 'italic', color: '#75452F', lineHeight: '1.5' }}>
              &ldquo;In the playroom of our youth, it wasn&apos;t just our cognitive skills levelling up; our hearts were quietly learning the game of life.&rdquo;
            </p>
          </blockquote>

          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.8', marginBottom: '24px' }}>
            Have you noticed how intense we get about winning a simple game? Think of the hunger to win during a
            family board game night — the way we plot, bargain, and maybe even bend a rule to come out on top. In the
            heat of the game, victory feels like everything. And when defeat strikes — landing on a snake, going
            bankrupt in Monopoly — there&apos;s that brief sting of frustration or the urge to demand a rematch.
          </p>

          <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', color: '#525252', lineHeight: '1.8', marginBottom: '40px' }}>
            In a game, a loss makes us fired up to play again and do better. But in life? When we stumble in our
            career or falter in a relationship, we often respond so differently. Instead of the playful determination
            we show in games, we might shut down, beat ourselves up, or start believing the whole game of life is rigged.
          </p>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '48px' }}>
            {['Resilience', 'Inspiration', 'Chasing Dreams', 'The Journey Within'].map((tag) => (
              <span key={tag} style={{
                padding: '5px 14px', borderRadius: '20px',
                border: '1px solid rgba(117,69,47,0.3)',
                fontFamily: 'var(--font-inria)', fontSize: '13px',
                color: '#75452F', cursor: 'pointer',
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: '#D4D4D4', marginBottom: '48px' }} />

          {/* Related posts */}
          <h3 style={{ fontFamily: 'var(--font-inria), Georgia, serif', fontSize: '24px', fontWeight: 700, color: '#272727', marginBottom: '24px' }}>
            If you liked this, you may like this
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {relatedPosts.map((post, i) => (
              <div key={post.slug}>
                <Link href={`/blogs/${post.slug}`} style={{ textDecoration: 'none', display: 'flex', gap: '16px', padding: '20px 0', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: '100px', height: '80px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                    <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '11px', color: '#75452F', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{post.category}</p>
                    <h4 style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 700, color: '#272727', lineHeight: '1.3' }}>{post.title}</h4>
                  </div>
                </Link>
                {i < relatedPosts.length - 1 && <div style={{ height: '1px', backgroundColor: '#D4D4D4' }} />}
              </div>
            ))}
          </div>
        </article>

        {/* Sidebar */}
        <aside style={{ width: '280px', flexShrink: 0, paddingTop: '24px' }}>
          {/* Author card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '28px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(117,69,47,0.08)',
          }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 12px', position: 'relative' }}>
              <Image src="/images/brown-logo.png" alt="Karishma" fill style={{ objectFit: 'cover' }} />
            </div>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 700, color: '#272727', marginBottom: '4px' }}>Karishma Chhatrapati</p>
            <p style={{ fontFamily: 'var(--font-roboto)', fontSize: '12px', color: '#8C8C8C', lineHeight: '1.5' }}>
              Mythologist, author, and emotional wellness guide.
            </p>
          </div>

          {/* Subscribe */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(117,69,47,1) 0%, rgba(168,111,80,1) 100%)',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'center',
          }}>
            <p style={{ fontFamily: 'var(--font-inria)', fontSize: '16px', fontWeight: 700, color: '#FFF9EE', marginBottom: '12px' }}>
              Subscribe Newsletters
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%', padding: '10px', borderRadius: '4px',
                border: 'none', fontFamily: 'var(--font-roboto)', fontSize: '13px',
                marginBottom: '10px', outline: 'none',
              }}
            />
            <button style={{
              width: '100%', padding: '10px', borderRadius: '4px',
              backgroundColor: '#272727', color: '#FFF9EE',
              fontFamily: 'var(--font-inria)', fontSize: '13px',
              fontWeight: 700, border: 'none', cursor: 'pointer',
            }}>
              Subscribe Now
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
