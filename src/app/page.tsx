import { Navbar, Hero, Gallery, About, Footer, PageTransition } from "@/components";

export default function Home() {
  return (
    <PageTransition>
      <div>
        <Navbar />
        <Hero />
        <Gallery />
        <About />
        <Footer />
      </div>
    </PageTransition>
  );
}
