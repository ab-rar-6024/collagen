'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Science',  href: '#science'  },
  { label: 'Product',  href: '#product'  },
  { label: 'Evidence', href: '#evidence' },
  { label: 'About',    href: '#about'    },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      // z-50 keeps navbar above the sticky hero (z-30/z-40)
      // fixed so it NEVER scrolls away regardless of what's below
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
        px-6 md:px-12 h-[64px]"
      aria-label="Main navigation"
    >
      {/* Subtle background so nav is readable over both bone + dark frames */}
      <div className="absolute inset-0 bg-bone/80 backdrop-blur-sm border-b border-pine/5" />

      {/* Logo */}
      <Link href="/" className="relative z-10 flex flex-col leading-none group">
        
        <span className="font-display text-[1.9rem] tracking-[0.09em] text-pine uppercase">
          Realis
        </span>
        
      </Link>

      {/* Nav links */}
      <nav className="relative z-10 hidden md:flex items-center gap-8">
        {NAV_LINKS.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="text-[11px] font-sans tracking-[0.18em] uppercase text-pine/70
              hover:text-pine transition-colors duration-200"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* CTA */}
      <Link
        href="#order"
        className="relative z-10 inline-flex items-center bg-pine text-bone
          px-5 py-2.5 rounded-full text-[10px] font-medium tracking-[0.2em] uppercase
          hover:bg-pine/90 transition-all duration-200 hover:scale-[1.02]"
      >
        Order Now
      </Link>
    </motion.header>
  );
}