'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe2 } from 'lucide-react';
import clsx from 'clsx';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/course-overview', label: 'Course' },
  { href: '/concepts', label: 'Concepts' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/ia-hub', label: 'IA Hub' },
  { href: '/exam-prep', label: 'Exam Prep' },
  { href: '/resources', label: 'Resources' },
  { href: '/news', label: 'News' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-forest-600 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-parchment-100 font-serif font-semibold text-lg hover:text-white transition-colors">
            <Globe2 className="w-5 h-5 text-earth-300" />
            DP Geography
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  'px-3 py-1.5 rounded text-sm font-medium transition-colors duration-150',
                  pathname === href || (href !== '/' && pathname.startsWith(href))
                    ? 'bg-forest-700 text-white'
                    : 'text-parchment-100 hover:bg-forest-500 hover:text-white'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-parchment-100 hover:text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-forest-700 border-t border-forest-500">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={clsx(
                  'px-3 py-2 rounded text-sm font-medium transition-colors',
                  pathname === href || (href !== '/' && pathname.startsWith(href))
                    ? 'bg-forest-800 text-white'
                    : 'text-parchment-100 hover:bg-forest-600 hover:text-white'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
