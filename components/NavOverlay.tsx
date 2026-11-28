// components/NavOverlay.tsx
'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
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

const CONTACT = {
  email: 'hello@platform360.co.za',
  phone: '+27 (0) 00 000 0000',
  location: 'Johannesburg, South Africa',
};

export default function NavOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Scroll lock while open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  // Focus management — focus the panel when opened
  useEffect(() => {
    if (isOpen && panelRef.current) {
      panelRef.current.focus();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed inset-0 z-[100] bg-night text-night-soft outline-none"
        >
          {/* Top bar inside the overlay — mirrors the header */}
          <div className="container-wide flex h-20 items-center justify-between md:h-24">
            <Link
              href="/"
              onClick={onClose}
              className="font-display text-lg tracking-tight"
            >
              PLATFORM360
            </Link>
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="group flex items-center gap-3 text-xs uppercase tracking-widest text-night-soft/60 transition-colors hover:text-night-soft"
            >
              Close
              <span className="relative block h-4 w-4">
                <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          {/* Main nav grid */}
          <div className="container-wide grid min-h-[calc(100vh-6rem)] grid-cols-1 gap-12 pb-16 md:grid-cols-[2fr_1fr] md:gap-20 md:pb-20">
            {/* Primary nav items */}
            <nav aria-label="Primary" className="flex flex-col justify-center">
              <ul className="space-y-2 md:space-y-3">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + i * 0.06,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group inline-flex items-baseline gap-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] tracking-tight transition-opacity hover:opacity-60"
                    >
                      <span className="translate-y-1 text-xs tracking-widest text-night-soft/30">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Right column — services and contact */}
            <div className="flex flex-col justify-center gap-12 md:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <p className="label mb-6 text-night-soft/40">Services</p>
                <ul className="space-y-3">
                  {SERVICES.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        onClick={onClose}
                        className="link-underline text-sm text-night-soft/70 transition-colors hover:text-night-soft md:text-base"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <p className="label mb-6 text-night-soft/40">Contact</p>
                <ul className="space-y-2 text-sm text-night-soft/70 md:text-base">
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="link-underline hover:text-night-soft"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                  <li>{CONTACT.phone}</li>
                  <li>{CONTACT.location}</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}