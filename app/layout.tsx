import type { Metadata, Viewport } from "next";
import { Figtree, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
// Decorative/secondary fonts: not preloaded so they never compete with the headline and body text.
const hand = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-hand", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });

const title = "Sophiko Pkhikidze — Senior Software Engineer (Front-End)";
const description =
  "7+ years in React, Next.js and TypeScript. Based in Tbilisi, open to remote work with EU teams.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sophiko-pkhikidze.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sophiko Pkhikidze",
    locale: "en_US",
    title,
    description,
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Sophiko Pkhikidze, Senior Software Engineer (Front-End). Front-end that makes people smile.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${hand.variable} ${mono.variable}`}>
      <body className="mode-recruiter">{children}</body>
    </html>
  );
}
