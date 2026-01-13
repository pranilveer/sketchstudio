import { Navbar, Hero, Gallery, About, Footer } from "@/components";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Gallery />
      <About />
      <Footer />
    </div>
  );
}
