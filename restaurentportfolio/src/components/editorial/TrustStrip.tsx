import Reveal from '@/components/common/Reveal';

interface TrustStripProps {
  variant?: 'light' | 'dark';
  label?: string;
}

const CLIENTS = [
  { name: 'Shake Plus', location: 'Nathdwara · Kankroli' },
  { name: 'Sakhdi', location: 'Rajasthan' },
];

/**
 * TrustStrip — real client names as wordmark-style typography.
 * No logos, no cards, no borders.
 * Two variants: light (early page trust) and dark (before CTA).
 */
export default function TrustStrip({ variant = 'dark', label = 'CLIENTS' }: TrustStripProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className={`trust-strip ${isDark ? 'trust-strip--dark' : 'trust-strip--light'}`}
      aria-label="Our clients"
      style={{
        background: isDark ? '#111009' : '#F4F1EB',
        padding: '60px 80px',
        borderTop: isDark ? 'none' : '1px solid var(--color-border-subtle)',
        borderBottom: isDark ? 'none' : '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <Reveal>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: isDark ? 'rgba(244,241,235,0.28)' : 'var(--color-text-tertiary)',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            {label}
          </span>
        </Reveal>

        <Reveal delay={1}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '64px',
              flexWrap: 'wrap',
            }}
          >
            {CLIENTS.map((client, i) => (
              <div
                key={client.name}
                style={{
                  textAlign: 'center',
                  opacity: isDark ? 0.72 : 0.85,
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 300,
                    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                    letterSpacing: '-0.02em',
                    color: isDark ? '#F4F1EB' : 'var(--color-text-primary)',
                    lineHeight: 1,
                    marginBottom: '6px',
                  }}
                >
                  {client.name}
                </span>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '8px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: isDark ? 'rgba(244,241,235,0.28)' : 'var(--color-text-tertiary)',
                  }}
                >
                  {client.location}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
