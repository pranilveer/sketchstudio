import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SketchModal } from "@/components";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sketch Studio - Original Art & Sketches",
  description: "Discover original sketches crafted with passion and precision. Explore portraits, landscapes, and abstract art by professional sketch artist and developer.",
  keywords: ["sketch art", "original artwork", "portraits", "landscapes", "abstract art", "digital art"],
  authors: [{ name: "Sketch Studio" }],
  creator: "Sketch Studio",
  publisher: "Sketch Studio",
  openGraph: {
    title: "Sketch Studio - Original Art & Sketches",
    description: "Discover original sketches crafted with passion and precision. Explore portraits, landscapes, and abstract art.",
    url: "https://sketchstudio.com",
    siteName: "Sketch Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sketch Studio - Original Art Gallery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sketch Studio - Original Art & Sketches",
    description: "Discover original sketches crafted with passion and precision.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <SketchModal />
      </body>
    </html>
  );
}
