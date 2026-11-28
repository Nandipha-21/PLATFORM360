// components/Footer.tsx
import Link from 'next/link';

const NAVIGATION = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/work' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

const SERVICES = [
  { label: 'Software Engineering', href: '/services/software-engineering' },
  { label: 'DevOps and Cloud', href: '/services/devops-cloud' },
  { label: 'Endpoint Management', href: '/services/endpoint-management' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'Technology Advisory', href: '/services/technology-advisory' },
];

const LEGAL = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms and conditions', href: '/terms' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-night text-night-soft">
      <div className="container-wide py-20 md:py-28">
        {/* Top: wordmark + closing statement */}
        <div className="grid grid-cols-1 gap-10 border-b border-night-soft/15 pb-16 md:grid-cols-[1.5fr_1fr] md:gap-20 md:pb-20">
          <div>
            <p className="font-display text-2xl tracking-tight md:text-3xl">
              PLATFORM360
            </p>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-night-soft/55 md:text-lg">
              A technology consulting and digital engineering firm helping
              businesses design, build, deploy, manage and improve their
              technology environments.
            </p>
          </div>

          <div className="md:pt-1">
            <p className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] tracking-tight text-night-soft/85">
              Technology.
              <br />
              Engineered with purpose.
            </p>
          </div>
        </div>

        {/* Middle: link columns */}
        <div className="grid grid-cols-2 gap-10 border-b border-night-soft/15 py-16 md:grid-cols-4 md:gap-16 md:py-20">
          <div>
            <p className="label mb-6 text-night-soft/40">Navigation</p>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-night-soft/70 hover:text-night-soft md:text-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-6 text-night-soft/40">Services</p>
            <ul className="space-y-3">
              {SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-night-soft/70 hover:text-night-soft md:text-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-6 text-night-soft/40">Legal</p>
            <ul className="space-y-3">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-night-soft/70 hover:text-night-soft md:text-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-6 text-night-soft/40">Contact</p>
            <ul className="space-y-3 text-sm text-night-soft/70 md:text-base">
              <li>
                <a
                  href="mailto:hello@platform360.co.za"
                  className="link-underline hover:text-night-soft"
                >
                  hello@platform360.co.za
                </a>
              </li>
              <li>+27 (0) 00 000 0000</li>
              <li>Johannesburg, South Africa</li>
              <li className="pt-2">
                <a
                  href="https://www.linkedin.com/"
                  className="link-underline hover:text-night-soft"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom: copyright */}
        <div className="flex flex-col justify-between gap-4 pt-10 text-xs text-night-soft/40 md:flex-row md:items-center">
          <p>© {year} PLATFORM360 Technologies. All rights reserved.</p>
          <p className="font-mono tracking-[0.2em]">Engineering what&rsquo;s next.</p>
        </div>
      </div>
    </footer>
  );
}