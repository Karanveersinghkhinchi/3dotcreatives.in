import Reveal from '@/components/common/Reveal';
import { Link } from 'react-router-dom';

interface ClientLogosProps {
  variant?: 'light' | 'dark';
  label?: string;
  showLinks?: boolean;
}

/**
 * ClientLogos — real brand logos from the actual client files.
 *
 * ShakePlus logo: orange circle, shows fine on both backgrounds.
 * Sakhdi logo: has a dark/black background — on dark sections it's perfect,
 *   on light sections we wrap it in a dark pill to give it proper context.
 *
 * Both logos are the original files saved by the user to /logos/.
 * Color palette respected: Ivory #F9F6F0, Charcoal #161412, Brass #C4954A, Wine #4E1F28.
 */
const CLIENTS = [
  {
    name: 'Shake Plus',
    logo: '/logos/shakeplus.jpg',
    href: '/work/shakeplus',
    alt: 'Shake Plus — The Cafeteria',
    isCircle: true,
    width: 100,
    height: 100,
  },
  {
    name: 'Sakhdi',
    logo: '/logos/sakhdi.jpg',
    href: '/work/sakhdi',
    alt: 'Sakhdi — From the Lap of Shreeji',
    isCircle: false,
    width: 200,
    height: 100,
  },
];

export default function ClientLogos({
  variant = 'dark',
  label = 'OUR CLIENTS',
  showLinks = true,
}: ClientLogosProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className="client-logos"
      aria-label="Our clients"
      style={{
        background: isDark ? '#111009' : '#F4F1EB',
        padding: '64px 80px',
        borderTop: isDark ? 'none' : '1px solid rgba(26,23,20,0.08)',
        borderBottom: isDark ? 'none' : '1px solid rgba(26,23,20,0.08)',
      }}
    >
      <div style={{ maxWidth: 1360, margin: '0 auto' }}>
        <Reveal>
          <span
            style={{
              display: 'block',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: isDark ? 'rgba(244,241,235,0.28)' : 'rgba(26,23,20,0.38)',
              marginBottom: 40,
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
              gap: 72,
              flexWrap: 'wrap',
            }}
          >
            {CLIENTS.map((client) => {
              // Sakhdi logo has a dark/black background.
              // On light sections, wrap it in a dark rounded pill so it looks intentional.
              // On dark sections, it sits naturally.
              const needsDarkPill = !isDark && !client.isCircle;

              const imgEl = (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: needsDarkPill ? '10px 20px' : 0,
                    borderRadius: needsDarkPill ? 8 : client.isCircle ? '50%' : 0,
                    background: needsDarkPill ? '#1A1714' : 'transparent',
                    opacity: isDark ? 0.88 : 0.82,
                    transition: 'transform 0.3s ease, opacity 0.3s ease',
                  }}
                  onMouseOver={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.07)'; (e.currentTarget as HTMLDivElement).style.opacity = '1'; }}
                  onMouseOut={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLDivElement).style.opacity = isDark ? '0.88' : '0.82'; }}
                >

                  <img
                    src={client.logo}
                    alt={client.alt}
                    loading="lazy"
                    width={client.width}
                    height={client.height}
                    style={{
                      display: 'block',
                      width: client.width,
                      height: client.height,
                      objectFit: 'contain',
                      borderRadius: client.isCircle ? '50%' : 4,
                    }}
                  />
                </div>
              );

              return showLinks ? (
                <Link
                  key={client.name}
                  to={client.href}
                  aria-label={`View ${client.name} case study`}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  {imgEl}
                </Link>
              ) : (
                <div key={client.name}>{imgEl}</div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
