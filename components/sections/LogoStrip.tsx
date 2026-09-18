"use client";

const CLIENTS = [
  "Chandravilla",
  "DivyaMatrika",
  "RK Marble",
  "Lords Hotels",
  "Sakhdi Restaurant",
  "KALJO",
  "Prem Marble",
  "Shri Radhe Boutique",
  "Shake Plus",
  "Boost Culture",
  "Srijanam Interiors",
  "Charvi Fashion",
  "Alsisar Mahal",
  "Chomu Palace",
  "Badnore Haveli",
  "Fairmont Udaipur",
];

// Three sets for a truly seamless loop
const MARQUEE_ITEMS = [...CLIENTS, ...CLIENTS, ...CLIENTS];

export default function LogoStrip() {
  return (
    <section
      aria-label="Selected clients"
      style={{
        backgroundColor: "var(--color-canvas)",
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
        paddingBlock: "1.375rem",
        overflow: "hidden",
      }}
    >
      {/* Single scrolling row — no hover pause */}
      <div
        aria-hidden="true"
        style={{ position: "relative" }}
      >
        {/* Left edge fade */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "8rem",
            zIndex: 2,
            pointerEvents: "none",
            background: "linear-gradient(to right, var(--color-canvas), transparent)",
          }}
        />
        {/* Right edge fade */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "8rem",
            zIndex: 2,
            pointerEvents: "none",
            background: "linear-gradient(to left, var(--color-canvas), transparent)",
          }}
        />

        {/* Marquee track — no hover pause */}
        <div
          style={{
            display: "flex",
            width: "max-content",
            animation: "marquee 36s linear infinite",
          }}
        >
          {MARQUEE_ITEMS.map((client, i) => (
            <div
              key={`${client}-${i}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--color-slate)",
                  whiteSpace: "nowrap",
                  paddingInline: "2rem",
                }}
              >
                {client}
              </span>
              {/* Dot separator */}
              <span
                aria-hidden="true"
                style={{
                  display: "block",
                  width: "3px",
                  height: "3px",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-border-dark)",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
