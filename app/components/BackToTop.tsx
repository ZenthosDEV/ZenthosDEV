'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SHOW_AFTER_PX = 400;

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  // Same height and size as the social button, on the opposite side.
  // z-[45] keeps it underneath the DARKVALE image preview.
  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Go to top"
      className={`fixed bottom-10 left-4 z-[45] flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-red-900/90 text-white transition-[opacity,visibility,translate] duration-300 hover:border-gold hover:bg-red-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
        isVisible ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-3'
      }`}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}
