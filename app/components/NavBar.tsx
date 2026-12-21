'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lock } from 'lucide-react';
import { notoSerif } from '../fonts/fonts';

interface NavBarProps {
  className?: string;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home', locked: false },
  { href: '/darkvale', label: 'DARKVALE', locked: false },
  { href: '/news', label: 'News', locked: false },
  { href: '/account', label: 'Account', locked: true },
  // This tab is disabled at this time
  // { href: '/downloads', label: 'Downloads', locked: true },
];

const NavBar = ({ className }: NavBarProps) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className={`flex justify-center px-2 sm:px-4 mb-6 sm:mb-8 ${className ?? ''}`.trim()}
    >
      <div className="surface inline-flex max-w-full items-center gap-0.5 sm:gap-1 rounded-full p-1 sm:p-1.5">
        {NAV_ITEMS.map(({ href, label, locked }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              aria-label={locked ? `${label} (Locked)` : label}
              className={`${notoSerif.className} inline-flex shrink-0 items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full px-2.5 min-[400px]:px-3 sm:px-4 py-1.5 sm:py-2 text-xs min-[400px]:text-[13px] sm:text-sm md:text-[15px] tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 ${
                isActive
                  ? 'bg-gradient-to-b from-red-800/70 to-red-950/80 text-white ring-1 ring-gold/45 shadow-[0_0_18px_rgba(179,20,31,0.35)]'
                  : 'text-ivory/65 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              {locked && (
                <Lock className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-red-400/85" aria-hidden="true" />
              )}
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default NavBar;
