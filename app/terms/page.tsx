// app/terms/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms governing the use of the PLATFORM360 website.',
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Legal"
          title="Terms and conditions."
          intro="These terms govern the use of this website. They do not replace any contract between PLATFORM360 and its clients."
        />

        <section className="container-wide pb-24 md:pb-32">
          <div className="mx-auto max-w-[68ch] space-y-10 text-base leading-relaxed text-graphite md:text-lg">
            <Section title="Use of this website">
              <p>
                This website is provided for informational purposes. The
                content is subject to change without notice, and we make no
                representation that it is complete or up to date.
              </p>
            </Section>

            <Section title="No warranty">
              <p>
                Information on this site is provided as-is. While we take
                care with our content, we do not warrant that it is accurate,
                complete or suitable for any particular purpose.
              </p>
            </Section>

            <Section title="Intellectual property">
              <p>
                Content on this site is owned by PLATFORM360 unless otherwise
                indicated. You may view and share content for personal,
                non-commercial purposes with attribution.
              </p>
            </Section>

            <Section title="External links">
              <p>
                We are not responsible for the content of websites we link
                to. External links are provided for convenience and do not
                imply endorsement.
              </p>
            </Section>

            <Section title="Contact">
              <p>
                Questions about these terms can be sent to
                hello@platform360.co.za.
              </p>
            </Section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}