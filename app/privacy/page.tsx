// app/privacy/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How PLATFORM360 handles information submitted through this website.',
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Legal"
          title="Privacy policy."
          intro="This policy describes how PLATFORM360 handles information submitted through this website."
        />

        <section className="container-wide pb-24 md:pb-32">
          <div className="mx-auto max-w-[68ch] space-y-10 text-base leading-relaxed text-graphite md:text-lg">
            <Section title="Information we collect">
              <p>
                When you submit the contact form on this site, we collect the
                information you provide: your name, email address, company,
                service of interest, and any message you write. We also
                collect basic technical information (such as your browser
                type) that our hosting infrastructure logs automatically.
              </p>
            </Section>

            <Section title="How we use it">
              <p>
                Information submitted through the contact form is used only
                to respond to your enquiry. We do not sell, rent or trade
                contact information, and we do not use it for marketing
                without your consent.
              </p>
            </Section>

            <Section title="Retention">
              <p>
                Enquiry information is retained for as long as necessary to
                respond to the enquiry and to maintain records of
                correspondence. You can request deletion at any time.
              </p>
            </Section>

            <Section title="Your rights">
              <p>
                You have the right to access, correct or request deletion of
                any personal information we hold about you. To exercise these
                rights, contact us at hello@platform360.co.za.
              </p>
            </Section>

            <Section title="Contact">
              <p>
                Questions about this policy can be sent to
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