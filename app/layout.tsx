import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"], // only width is used (condensed headings); dropping opsz shrinks the file
  variable: "--font-display",
});
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
// Decorative/secondary fonts: not preloaded so they never compete with the headline and body text.
const hand = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-hand", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://sophiko-pkhikidze.vercel.app"),
  title: "Sophiko Pkhikidze — Senior Front-End Developer",
  description:
    "Senior front-end developer from Tbilisi. 7+ years in React, Next.js and TypeScript. Open to remote work with EU teams.",
  openGraph: {
    title: "Sophiko Pkhikidze — Senior Front-End Developer",
    description: "7+ years in React, Next.js and TypeScript. Helped rewrite a betting platform from Angular to React and Next.js.",
    images: ["/little-sophiko.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="egyptian" className={`${display.variable} ${body.variable} ${hand.variable} ${mono.variable}`}>
      <body className="mode-recruiter">{children}</body>
    </html>
  );
}
