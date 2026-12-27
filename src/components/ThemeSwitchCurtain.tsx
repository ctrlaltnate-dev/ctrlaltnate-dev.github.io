import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useApp } from '../context/AppContext';

/**
 * Full-screen Theme Switch Curtain positioned BELOW the Docks (z-[44] < z-50).
 * Fades the entire viewport into the target theme's solid background color
 * (#050606 for Dark, #f4f6f4 for Light) while keeping the Navigation Dock
 * floating crisp above it, then lifts smoothly once the new theme & WebGL paint.
 */
export function ThemeSwitchCurtain() {
  const { isThemeSwitching, switchingToTheme } = useApp();
  const [rendered, setRendered] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isThemeSwitching) {
      setRendered(true);
    }
  }, [isThemeSwitching]);

  useEffect(() => {
    if (!rendered || !curtainRef.current) return;
    const el = curtainRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      if (!isThemeSwitching) setRendered(false);
      return;
    }

    if (isThemeSwitching) {
      gsap.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' }
      );
    } else {
      gsap.to(el, {
        opacity: 0,
        duration: 0.56,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: () => setRendered(false),
      });
    }
  }, [isThemeSwitching, rendered]);

  if (!rendered) return null;

  const targetBg = switchingToTheme === 'dark' ? '#050606' : '#f4f6f4';

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[44] pointer-events-none"
      style={{
        backgroundColor: targetBg,
        willChange: 'opacity',
      }}
    />
  );
}
