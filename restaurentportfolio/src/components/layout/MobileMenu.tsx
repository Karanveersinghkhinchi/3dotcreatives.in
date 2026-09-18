import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, contact } from '@/data/navigation';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: Props) {
  const location = useLocation();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Focus first link when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstLinkRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close on route change
  useEffect(() => {
    onClose();
  }, [location]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${isOpen ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      onClick={handleBackdropClick}
    >
      <nav className="mobile-menu__links" aria-label="Mobile navigation">
        {navLinks.map((link, i) => (
          <Link
            key={link.href}
            to={link.href}
            ref={i === 0 ? firstLinkRef : undefined}
            onClick={onClose}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          style={{ color: 'var(--color-whatsapp)' }}
        >
          Start a Project →
        </a>
      </nav>
      <div className="mobile-menu__footer">
        3DOTCREATIVES · NATHDWARA, RAJASTHAN
      </div>
    </div>
  );
}
