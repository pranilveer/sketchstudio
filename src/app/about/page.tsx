import type { Metadata } from 'next';
import { Navbar, About, Footer } from '@/components';

export const metadata: Metadata = {
  title: 'About - Sketch Studio',
  description: 'Learn about the artist behind Sketch Studio - a unique blend of sketch artistry and software development expertise.',
  keywords: ['about artist', 'sketch artist', 'software developer', 'art background'],
  openGraph: {
    title: 'About - Sketch Studio',
    description: 'Learn about the artist behind Sketch Studio.',
    url: 'https://sketchstudio.com/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <About />
      </div>
      <Footer />
    </div>
  );
}
