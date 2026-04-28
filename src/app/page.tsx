import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ScrollSections from '@/components/ScrollSections';
import BottomSections from '@/components/BottomSections';

export default function Home() {
  return (
    // relative is required — framer-motion useScroll needs a positioned ancestor
    <main className="relative">
      <Navbar />
      <Hero />
      <ScrollSections />
      <BottomSections />
    </main>
  );
}