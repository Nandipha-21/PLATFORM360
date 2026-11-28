// components/Header.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import NavOverlay from './NavOverlay';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="container-wide flex h-20 items-center justify-between md:h-24">
          <Link
            href="/"
            className="font-display text-base tracking-tight text-night-soft md:text-lg"
            aria-label="PLATFORM360 — Home"
          >
            PLATFORM360
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            <Link
              href="/contact"
              className="hidden text-xs uppercase tracking-widest text-night-soft/70 transition-colors hover:text-night-soft md:inline-block"
            >
              Start a project
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              className="group flex items-center gap-3 text-xs uppercase tracking-widest text-night-soft"
            >
              Menu
              <span className="relative block h-4 w-5">
                <span className="absolute left-0 top-1.5 h-px w-5 bg-current transition-transform duration-300 group-hover:translate-y-[-2px]" />
                <span className="absolute left-0 top-2.5 h-px w-5 bg-current transition-transform duration-300 group-hover:translate-y-[2px]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <NavOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}