import Link from "next/link";

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: "var(--color-void)" }}
    >
      {/* Subtle editorial background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 60%, rgba(74,90,53,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Three-dot motif — large, decorative, top-right */}
      <div
        className="absolute top-16 right-12 pointer-events-none select-none hidden lg:flex flex-col gap-4"
        aria-hidden="true"
      >
        {["", "", ""].map((_, i) => (
          <span
            key={i}
            className="block w-2 h-2 rounded-full"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              transform: `translateX(${i * 6}px)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center container">
        {/* Error code */}
        <p
          className="font-mono text-sm mb-8 tracking-widest"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          404 — PAGE NOT FOUND
        </p>

        {/* Headline */}
        <h1
          className="font-bold text-white mb-6"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
          }}
        >
          Nothing here.
          <br />
          <span style={{ color: "var(--color-olive-pale, #8A9E6F)", fontStyle: "italic" }}>
            But the vault is.
          </span>
        </h1>

        {/* Body */}
        <p
          className="mt-8 mx-auto"
          style={{
            color: "rgba(255,255,255,0.35)",
            maxWidth: "38ch",
            fontSize: "1.0625rem",
            lineHeight: 1.6,
          }}
        >
          This page doesn't exist. The work does.
          <br />
          Head back and find something worth seeing.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
            style={{ backgroundColor: "var(--color-olive-deep)" }}
          >
            Go Home
          </Link>
          <Link
            href="/vault"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm border transition-all duration-300 hover:border-white/30"
            style={{
              borderColor: "rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Browse the Vault
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Three-dot signature */}
        <div className="flex items-center justify-center gap-1.5 mt-16" aria-hidden="true">
          {["", "", ""].map((_, i) => (
            <span
              key={i}
              className="block w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
