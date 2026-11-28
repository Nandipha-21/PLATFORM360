// app/page.tsx
import Header from '@/components/Header';
import Hero from '@/components/sections/Hero';
import Philosophy from '@/components/sections/Philosophy';
import Differentiation from '@/components/sections/Differentiation';
import CorePrinciple from '@/components/sections/CorePrinciple';
import Services from '@/components/sections/Services';
import OurWork from '@/components/sections/OurWork';
import FeaturedProject from '@/components/sections/FeaturedProject';
import Approach from '@/components/sections/Approach';
import Advisory from '@/components/sections/Advisory';
import CollaborationCTA from '@/components/sections/CollaborationCTA';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Differentiation />
        <CorePrinciple />
        <Services />
        <OurWork />
        <FeaturedProject />
        <Approach />
        <Advisory />
        <CollaborationCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}