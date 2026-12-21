'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { notoSerif } from '../fonts/fonts';

interface NavBarProps {
  className?: string;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/darkvale', label: 'DARKVALE' },
  { href: '/news', label: 'News' },
  { href: '/account', label: 'Account' },
  // This tab is disabled at this time
  // { href: '/downloads', label: 'Downloads' },
];

const NavBar = ({ className }: NavBarProps) => {
  const pathname = usePathname();

  return (
    <nav className={`flex justify-center mb-8 ${className ?? ''}`.trim()}>
      <div
        role="tablist"
        aria-label="Primary navigation"
        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-transparent px-4 py-3 backdrop-filter backdrop-blur-sm"
      >
        {NAV_ITEMS.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              role="tab"
              aria-selected={isActive}
              className={`${notoSerif.className} rounded-full px-4 py-1.5 text-xl transition-colors duration-200 ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default NavBar;
