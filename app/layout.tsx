import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { generateMetadata as genMeta, organizationSchema } from "@/lib/utils/seo";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SearchOverlay from "@/components/search/SearchOverlay";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { Analytics } from "@vercel/analytics/react";


// ─── Fonts via next/font — self-hosted, zero external request, zero CLS ───
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = genMeta({
  title: undefined, // Uses default
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
    >
      <head>
        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3D4A2E" />
        <meta name="color-scheme" content="light" />
      </head>
      <body>
        {/* Skip to content — must be first focusable element for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
          style={{ backgroundColor: "var(--color-olive)", color: "white" }}
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          {/* Custom cursor — desktop only */}
          <CustomCursor />
          {/* Search overlay — keyboard ⌘K */}
          <SearchOverlay />
          {/* Navigation */}
          <Navbar />
          {/* Page content */}
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          {/* Footer */}
          <Footer />
          {/* Analytics — zero-config Vercel Analytics */}
          <Analytics />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

