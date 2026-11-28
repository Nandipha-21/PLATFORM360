// app/layout.tsx
import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { MotionConfig } from 'framer-motion';
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display-google",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body-google",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://platform360.co.za'
  ),
  title: {
    default: "PLATFORM360 — Engineering what's next",
    template: '%s — PLATFORM360',
  },
  description:
    "PLATFORM360 is a technology consulting and digital engineering firm helping businesses design, build, deploy and improve their technology environments.",
  applicationName: 'PLATFORM360',
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    siteName: 'PLATFORM360',
    title: "PLATFORM360 — Engineering what's next",
    description:
      'Software engineering, DevOps, infrastructure and advisory. Technology, engineered with purpose.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "PLATFORM360 — Engineering what's next",
    description:
      'Software engineering, DevOps, infrastructure and advisory. Technology, engineered with purpose.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full font-body">
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
</body>
    </html>
  );
}
