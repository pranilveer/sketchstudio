import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SketchModal } from "@/components";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Sketch Studio - Luxury Art Portfolio",
  description: "Discover exceptional original sketches crafted with meticulous precision. A premium collection of portraits, landscapes, and abstract art by master sketch artist.",
  keywords: ["luxury sketch art", "premium artwork", "contemporary sketches", "fine art portfolio", "original drawings"],
  authors: [{ name: "Sketch Studio" }],
  creator: "Sketch Studio",
  publisher: "Sketch Studio",
  openGraph: {
    title: "Sketch Studio - Luxury Art Portfolio",
    description: "Discover exceptional original sketches crafted with meticulous precision.",
    url: "https://sketchstudio.com",
    siteName: "Sketch Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sketch Studio - Luxury Art Gallery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sketch Studio - Luxury Art Portfolio",
    description: "Discover exceptional original sketches crafted with meticulous precision.",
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <SmoothScrollProvider>
          {children}
          <SketchModal />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
