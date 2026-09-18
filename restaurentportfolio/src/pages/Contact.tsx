import { useState } from 'react';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import Reveal from '@/components/common/Reveal';
import { ik } from '@/lib/cdn';
import { contact } from '@/data/navigation';

type FormData = {
  restaurant_name: string;
  location: string;
  instagram: string;
  service: string;
  challenge: string;
  budget: string;
  source: string;
};

const INITIAL: FormData = {
  restaurant_name: '', location: '', instagram: '', service: '',
  challenge: '', budget: '', source: '',
};

export default function Contact() {
  usePageMeta({
    title: 'Start a Project — 3dotcreatives',
    description: 'Tell us about your restaurant. Based in Nathdwara, Rajasthan — working with hospitality brands across India.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });
  const pageRef = useRevealChildren<HTMLDivElement>();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [state, setState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.restaurant_name || !form.location) return;
    setState('submitting');
    const lines = [
      `Hi 3dotcreatives!`,
      ``,
      `Restaurant: ${form.restaurant_name}`,
      `Location: ${form.location}`,
      form.instagram ? `Instagram / Web: ${form.instagram}` : '',
      form.service ? `Looking for: ${form.service}` : '',
      form.budget ? `Budget: ${form.budget}` : '',
      form.challenge ? `\nChallenge:\n${form.challenge}` : '',
      form.source ? `\nFound us via: ${form.source}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/917296902012?text=${encodeURIComponent(lines)}`, '_blank');
    setState('success');
    setTimeout(() => setState('idle'), 4000);
  };

  const inputStyle = (extra?: object) => ({
    display: 'block', width: '100%', background: 'rgba(26,23,20,0.04)',
    border: '1px solid rgba(26,23,20,0.15)', padding: '14px 16px',
    fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--color-text-primary)',
    outline: 'none', transition: 'border-color 0.2s', ...extra,
  });

  return (
    <div ref={pageRef}>
      {/* ── HERO ────────────────────────────────────────── */}
      <section style={{ background: '#F4F1EB', display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 80, padding: 'calc(64px + 100px) 80px 80px', maxWidth: 1360, margin: '0 auto' }}>
        <div>
          <Reveal><span className="eyebrow">START A PROJECT</span></Reveal>
          <Reveal delay={1}><h1 className="display-title" style={{ fontSize: 'clamp(2.5rem,4.5vw,4.25rem)', marginBottom: 24 }}>Tell us about<br />your restaurant.</h1></Reveal>
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#7A6E62', maxWidth: '44ch', lineHeight: 1.72 }}>We work with restaurants, cafés and hospitality groups across Rajasthan. Every project starts with a conversation.</p></Reveal>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center' }}>
          {[
            { label: 'STUDIO', value: 'Nathdwara, Rajasthan' },
            { label: 'RESPONSE', value: 'Within 48 hours' },
            { label: 'CONTACT', value: '+91 72969 02012', href: contact.whatsappHref },
            { label: 'INSTAGRAM', value: '@3dotcreatives', href: contact.instagramHref },
          ].map(item => (
            <Reveal key={item.label}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 4 }}>{item.label}</span>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'var(--color-text-primary)', textDecoration: 'none', borderBottom: '1px solid rgba(26,23,20,0.15)', paddingBottom: 2 }}>{item.value}</a>
              ) : (
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'var(--color-text-primary)' }}>{item.value}</span>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FORM ─────────────────────────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '80px 80px 120px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 80 }}>
          <form id="contact-form" onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label htmlFor="c-restaurant" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>Restaurant Name *</label>
                <input id="c-restaurant" type="text" required value={form.restaurant_name} onChange={set('restaurant_name')} style={inputStyle()} placeholder="e.g. The Blue Door Café" />
              </div>
              <div>
                <label htmlFor="c-location" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>Location *</label>
                <input id="c-location" type="text" required value={form.location} onChange={set('location')} style={inputStyle()} placeholder="City / Area" />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="c-instagram" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>Instagram or Website</label>
              <input id="c-instagram" type="text" value={form.instagram} onChange={set('instagram')} style={inputStyle()} placeholder="@handle or https://..." />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="c-service" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>What are you looking for?</label>
              <select id="c-service" value={form.service} onChange={set('service')} style={{ ...inputStyle(), cursor: 'pointer' }}>
                <option value="">Select a service…</option>
                {['Food Photography', 'Ambience Film', 'Influencer Campaign', 'Social Content System', 'Everything', 'Not sure yet'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="c-challenge" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>What's not working right now?</label>
              <textarea id="c-challenge" rows={5} value={form.challenge} onChange={set('challenge')} style={{ ...inputStyle({ resize: 'vertical', minHeight: 120 }) }} placeholder="What do you want to be different about how your restaurant looks online?" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 10 }}>Budget Range</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Under ₹20k/mo', '₹20k–₹50k/mo', '₹50k+/mo', 'Not sure'].map(b => (
                  <label key={b} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <input type="radio" name="budget" value={b} checked={form.budget === b} onChange={set('budget')} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.10em', textTransform: 'uppercase', color: form.budget === b ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)', border: `1px solid ${form.budget === b ? 'var(--color-text-primary)' : 'rgba(26,23,20,0.20)'}`, padding: '6px 12px', transition: 'all 0.2s' }}>{b}</span>
                  </label>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 28 }}>
              <label htmlFor="c-source" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 6 }}>How did you find us?</label>
              <input id="c-source" type="text" value={form.source} onChange={set('source')} style={inputStyle()} placeholder="WhatsApp, Instagram, a friend…" />
            </div>
            <button type="submit" disabled={state === 'submitting'} style={{ background: state === 'success' ? '#2D4A3E' : 'var(--color-text-primary)', border: 'none', padding: '16px 32px', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F4F1EB', cursor: 'pointer', transition: 'background 0.3s' }}>
              {state === 'success' ? 'SENT — WHATSAPP OPENING…' : state === 'submitting' ? 'SENDING…' : 'SEND INQUIRY →'}
            </button>
          </form>

          {/* Contact sidebar */}
          <div style={{ paddingTop: 8 }}>
            <div style={{ marginBottom: 48 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 12 }}>WHATSAPP</span>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#7A6E62', marginBottom: 16 }}>For faster response, message us directly.</p>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '14px 24px', background: '#25D366', color: '#fff', textDecoration: 'none' }}>WHATSAPP US →</a>
            </div>
            <div style={{ marginBottom: 48 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 8 }}>LOCATION</span>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'var(--color-text-primary)', marginBottom: 4 }}>Nathdwara, Rajasthan, India</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: '#7A6E62' }}>We travel for shoots.</p>
            </div>
            <div>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 8 }}>SOCIAL</span>
              <a href={contact.instagramHref} target="_blank" rel="noopener noreferrer" className="underline-cta">Instagram →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROOF STRIP ──────────────────────────────────── */}
      <div style={{ background: '#F4F1EB', borderTop: '1px solid var(--color-border-subtle)', padding: '48px 80px', textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#A09488' }}>
          Approximately ₹2,00,000 in one campaign · Shake Plus · Nathdwara ·{' '}
          <a href="/work/2-lakh-one-day" style={{ color: '#C4954A', textDecoration: 'none' }}>Read the case study →</a>
        </span>
      </div>
    </div>
  );
}
