'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import styles from './PageLoader.module.css';

const INTRO_MIN_MS = 2800; // the intro always plays at least this long
const INTRO_MAX_MS = 6000; // never hold visitors longer, even on a slow connection
const NAV_MS = 700;

type Phase = 'intro' | 'nav' | 'leaving' | 'done';

export default function PageLoader() {
  const pathname = usePathname();
  // Starts as 'intro' so every full page load is covered from the first paint
  const [phase, setPhase] = useState<Phase>('intro');
  const [shownPath, setShownPath] = useState(pathname);
  // Kept apart from the phase so the intro keeps its title and bar while fading out
  const [isIntro, setIsIntro] = useState(true);

  // Adjusting state during render covers the new page before it is painted
  if (pathname !== shownPath) {
    setShownPath(pathname);
    if (phase !== 'intro') {
      setPhase('nav');
      setIsIntro(false);
    }
  }

  useEffect(() => {
    if (phase !== 'intro') return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const finish = () => setPhase('leaving');
    let minTimePassed = false;
    let pageLoaded = document.readyState === 'complete';

    const onLoad = () => {
      pageLoaded = true;
      if (minTimePassed) finish();
    };
    window.addEventListener('load', onLoad);

    const minTimer = setTimeout(() => {
      minTimePassed = true;
      if (pageLoaded) finish();
    }, INTRO_MIN_MS);
    const maxTimer = setTimeout(finish, INTRO_MAX_MS);

    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener('load', onLoad);
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'nav') return;
    const timer = setTimeout(() => setPhase('leaving'), NAV_MS);
    return () => clearTimeout(timer);
  }, [phase, pathname]);

  useEffect(() => {
    if (phase !== 'leaving') return;
    // Matches the fade-out duration in the stylesheet
    const timer = setTimeout(() => setPhase('done'), 600);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;


  return (
    <div
      data-page-loader
      role="status"
      aria-label="Loading"
      className={`${styles.overlay} ${isIntro ? '' : styles.nav} ${phase === 'leaving' ? styles.leaving : ''}`}
    >
      <div className={styles.sigil}>
        <span className={styles.ring} />
        <span className={styles.ringInner} />
        <Image
          src="/static/eye-red-black.svg"
          alt=""
          width={240}
          height={94}
          loading="eager"
          className={styles.eye}
        />
      </div>
      {isIntro && (
        <>
          <p className={styles.title}>Zenthos</p>
          <div className={styles.bar} />
        </>
      )}
    </div>
  );
}
