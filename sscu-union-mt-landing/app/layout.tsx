import type { Metadata } from "next";
import { eventMeta } from "@/data/event-meta";
import "./globals.css";

export const metadata: Metadata = {
  title: eventMeta.title,
  description: eventMeta.description,
  openGraph: {
    title: eventMeta.title,
    description: eventMeta.description,
    images: [{
      url: '/brand/sscu-logo.png', // Temporary OG image, ideally an actual designed OG image
      width: 1200,
      height: 630,
      alt: eventMeta.title,
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
