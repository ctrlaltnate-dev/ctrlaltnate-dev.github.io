import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks whether an element is currently inside (or near) the viewport.
 * Used to pause continuous animations, timers, and WebGL loops when off-screen.
 */
export function useInViewport(
  ref: RefObject<Element | null>,
  rootMargin = '140px 0px',
  initial = true
): boolean {
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin, threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
