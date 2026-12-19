import type { Metadata, Viewport } from "next";
import { Figtree, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
// Decorative/secondary fonts: not preloaded so they never compete with the headline and body text.
const hand = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-hand", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://sophiko-pkhikidze.vercel.app"),
  title: "Sophiko Pkhikidze — Senior Front-End Developer",
  description:
    "Senior front-end developer from Tbilisi. 7+ years in React, Next.js and TypeScript. Open to remote work with EU teams.",
  openGraph: {
    title: "Sophiko Pkhikidze — Senior Front-End Developer",
    description: "7+ years in React, Next.js and TypeScript. Helped rewrite a betting platform from Angular to React and Next.js.",
    images: ["/little-sophiko-studio.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${hand.variable} ${mono.variable}`}>
      <body className="mode-recruiter">{children}</body>
    </html>
  );
}
