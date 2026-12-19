import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Fraunces, Space_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
});

const frauncesItalic = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: "italic",
  variable: "--font-fraunces-italic",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const title = "Nikhil Nandakumar — Animated Portfolio";
const description =
  "Still in training. Already shipping. A scroll-driven road trip through the work of Nikhil Nandakumar — AI engineer in training in Vadodara — from golden hour to sunrise, drawn live in one canvas.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s — Nikhil Nandakumar",
  },
  description,
  keywords: [
    "Nikhil Nandakumar",
    "Animated Portfolio",
    "Scrollytelling Portfolio",
    "AI Engineer in Training",
    "Applied AI",
    "NLP",
    "Computer Science",
    "Vadodara",
    "Next.js",
    "Canvas",
    "Tailwind CSS",
    "Flutter",
  ],
  authors: [{ name: "Nikhil Nandakumar" }],
  creator: "Nikhil Nandakumar",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Nikhil Nandakumar — Animated Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#17130f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${frauncesItalic.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen font-sans text-ink antialiased">
        <noscript>
          {/* Without JS the canvas never paints, so fall back to the clean paper edition. */}
          <style>{`
            html{scroll-behavior:auto}
            body{background-image:none !important}
            [data-scene],.grain,.sky-mark{display:none !important}
            .scene-copy{--copy-strong:#17130f;--copy-body:#3c352c;--copy-accent:#c9482f;--copy-line:rgba(23,19,15,.2);text-shadow:none}
            .reveal{opacity:1 !important;transform:none !important;transition:none !important}
            .hero-rise,.gauge-needle,.badge-progress .badge-dot{animation:none !important}
            .stop{min-height:0 !important}
            .stop-stage{position:static !important;min-height:0 !important;padding-top:2rem !important;padding-bottom:2rem !important}
            .card{box-shadow:4px 4px 0 0 rgba(23,19,15,.14)}
          `}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
