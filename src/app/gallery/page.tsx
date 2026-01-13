import type { Metadata } from 'next';
import { Navbar, Gallery, Footer } from '@/components';

export const metadata: Metadata = {
  title: 'Gallery - Sketch Studio',
  description: 'Explore our complete collection of original sketches including portraits, landscapes, abstract art, and character designs.',
  keywords: ['sketch gallery', 'art portfolio', 'original sketches', 'portraits', 'landscapes'],
  openGraph: {
    title: 'Gallery - Sketch Studio',
    description: 'Explore our complete collection of original sketches.',
    url: 'https://sketchstudio.com/gallery',
  },
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Gallery />
      </div>
      <Footer />
    </div>
  );
}
