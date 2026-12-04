'use client';

import { useState, FormEvent, type CSSProperties, type ReactNode, type FocusEvent } from 'react';
import Link from 'next/link';

type FormState = 'idle' | 'loading' | 'success' | 'error';

// P0-05: Validation error state per field
type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const ENDPOINT = 'https://formspree.io/f/moveeged';

/* ─── Shared input/select/textarea styles ──────────────────── */
const fieldStyle: CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(255,255,255,0.12)',
  color: 'white',
  fontSize: '16px',
  fontFamily: 'var(--font-body)',
  padding: '0.75rem 0',
  outline: 'none',
  appearance: 'none',
  WebkitAppearance: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle: CSSProperties = {
  display: 'block',
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.3)',
  marginBottom: '0.35rem',
};

const errorStyle: CSSProperties = {
  fontSize: '11px',
  color: '#F87171',
  marginTop: '0.35rem',
  display: 'block',
};

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <label style={labelStyle}>{label}</label>
      {children}
      {error && <span style={errorStyle} role="alert">{error}</span>}
    </div>
  );
}

function onFocus(e: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.4)';
}
function onBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.12)';
}

/* ─── Success Screen ────────────────────────────────────────── */
function SuccessScreen() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '1.5rem',
        paddingTop: '2rem',
      }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="31" stroke="var(--color-olive-pale)" strokeWidth="1.5" />
        <path d="M20 32l9 9 15-18" stroke="var(--color-olive-pale)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(22px, 3vw, 36px)',
            color: 'white',
            lineHeight: 1.15,
            marginBottom: '0.5rem',
          }}
        >
          Project brief received.
        </p>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '15px', maxWidth: '36ch' }}>
          We&apos;ll be in touch within 24 hours.
        </p>
      </div>

      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
          textDecoration: 'none',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
      >
        &#8592; Back to site
      </Link>
    </div>
  );
}

/* ─── P0-05: Client-side validation ───────────────────────── */
function validateForm(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = (data.get('name') as string)?.trim();
  const email = (data.get('email') as string)?.trim();
  const message = (data.get('message') as string)?.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  }
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!message) {
    errors.message = 'Please tell us a bit about your project.';
  }

  return errors;
}

/* ─── Main Component ────────────────────────────────────────── */
export default function ContactForm() {
  const [status, setStatus] = useState<FormState>('idle');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    // P0-05: Validate before sending — noValidate is intentional for custom UX
    const errors = validateForm(data);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStatus('loading');

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(
          (json as { error?: string }).error ||
            'Something went wrong. Please try again or email us directly.'
        );
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. Check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success') return <SuccessScreen />;

  const isLoading = status === 'loading';

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        <Field label="Name *" error={fieldErrors.name}>
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            disabled={isLoading}
            style={fieldStyle}
            onFocus={onFocus}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={!!fieldErrors.name}
          />
        </Field>

        <Field label="Company / Brand">
          <input
            type="text"
            name="company"
            placeholder="Company or brand"
            disabled={isLoading}
            style={fieldStyle}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </Field>

        <Field label="Email *" error={fieldErrors.email}>
          <input
            type="email"
            name="email"
            required
            placeholder="hello@yourbrand.com"
            disabled={isLoading}
            style={fieldStyle}
            onFocus={onFocus}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={!!fieldErrors.email}
          />
        </Field>

        <Field label="Project Type">
          <select
            name="project_type"
            disabled={isLoading}
            style={{ ...fieldStyle, cursor: 'pointer', color: 'rgba(255,255,255,0.7)' }}
            onFocus={onFocus}
            onBlur={onBlur}
            defaultValue=""
          >
            <option value="" disabled style={{ background: '#0A0B08' }}>Select a project type</option>
            <option value="Brand Film" style={{ background: '#0A0B08' }}>Brand Film</option>
            <option value="Commercial Photography" style={{ background: '#0A0B08' }}>Commercial Photography</option>
            <option value="Social Content" style={{ background: '#0A0B08' }}>Social Content & Reels</option>
            <option value="Creative Direction" style={{ background: '#0A0B08' }}>Creative Direction</option>
            <option value="Drone Cinematography" style={{ background: '#0A0B08' }}>Drone Cinematography</option>
            <option value="Website Design" style={{ background: '#0A0B08' }}>Website Design</option>
            <option value="Other" style={{ background: '#0A0B08' }}>Other</option>
          </select>
        </Field>

        {/* P1: Budget anchors updated to reflect actual commercial scale */}
        <Field label="Project Investment">
          <select
            name="budget"
            disabled={isLoading}
            style={{ ...fieldStyle, cursor: 'pointer', color: 'rgba(255,255,255,0.7)' }}
            onFocus={onFocus}
            onBlur={onBlur}
            defaultValue=""
          >
            <option value="" disabled style={{ background: '#0A0B08' }}>Select investment range</option>
            <option value="₹1L–₹3L" style={{ background: '#0A0B08' }}>&#x20B9;1L – &#x20B9;3L</option>
            <option value="₹3L–₹7L" style={{ background: '#0A0B08' }}>&#x20B9;3L – &#x20B9;7L</option>
            <option value="₹7L–₹15L" style={{ background: '#0A0B08' }}>&#x20B9;7L – &#x20B9;15L</option>
            <option value="₹15L–₹30L" style={{ background: '#0A0B08' }}>&#x20B9;15L – &#x20B9;30L</option>
            <option value="₹30L+" style={{ background: '#0A0B08' }}>&#x20B9;30L+</option>
            <option value="USD/AED budget" style={{ background: '#0A0B08' }}>USD / AED budget</option>
            <option value="Let's scope it" style={{ background: '#0A0B08' }}>Let&apos;s scope it together</option>
          </select>
        </Field>

        <Field label="Project Details *" error={fieldErrors.message}>
          <textarea
            name="message"
            rows={5}
            required
            placeholder="Tell us about your project — brand, location, timeline, goals..."
            disabled={isLoading}
            style={{ ...fieldStyle, resize: 'vertical', minHeight: '120px', lineHeight: 1.6 }}
            onFocus={onFocus}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={!!fieldErrors.message}
          />
        </Field>

        {status === 'error' && (
          <p role="alert" style={{ fontSize: '13px', color: '#F87171', marginTop: '-0.5rem' }}>
            {errorMsg}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={isLoading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.9rem 2.25rem',
              borderRadius: '9999px',
              background: isLoading ? 'rgba(200,205,184,0.5)' : 'var(--color-olive-pale)',
              color: 'var(--color-void)',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s, transform 0.2s',
              opacity: isLoading ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isLoading) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.03)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
            }}
          >
            {isLoading ? 'Sending\u2026' : 'Send Brief \u2197'}
          </button>
        </div>

      </div>
    </form>
  );
}
