// app/contact/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Contact from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with PLATFORM360 about a project, a technology environment or an advisory engagement.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Contact"
          title="Start a conversation."
          intro="Tell us about a project, a technology environment or a challenge you're working through. We'll respond as soon as we can."
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}