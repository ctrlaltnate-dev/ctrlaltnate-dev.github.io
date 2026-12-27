import React, { useEffect, useRef, useState } from 'react';

/**
 * Shared darkened + blurred backdrop styling for EVERY modal/overlay.
 * Rendered as a sibling behind the dialog card so GPU opacity animation
 * never causes backdrop-filter stutter or pop-in on child glass surfaces.
 */
export function overlayBackdropStyle(isLight: boolean): React.CSSProperties {
  return {
    backgroundColor: isLight ? 'rgba(8, 13, 10, 0.56)' : 'rgba(2, 4, 3, 0.74)',
    backdropFilter: 'blur(14px) saturate(88%)',
    WebkitBackdropFilter: 'blur(14px) saturate(88%)',
    willChange: 'opacity',
  };
}

interface TypewriterTextProps {
  text: string;
  /** Characters typed per second */
  speed?: number;
  /** Initial delay before typing starts (ms) */
  delayMs?: number;
  /** Changing this key restarts typing (e.g. when a modal reopens) */
  replayKey?: string | number;
  /** Optional custom renderer for the revealed text substring */
  render?: (visibleText: string, done: boolean) => React.ReactNode;
  /** Called sparingly while typing so scroll containers can follow smoothly */
  onProgress?: () => void;
  /** Show subtle blinking cursor while typing */
  cursor?: boolean;
  className?: string;
}

export function TypewriterText({
  text,
  speed = 72,
  delayMs = 0,
  replayKey,
  render,
  onProgress,
  cursor = true,
  className,
}: TypewriterTextProps) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [count, setCount] = useState<number>(() => (reducedMotion ? text.length : 0));
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    if (reducedMotion || !text) {
      setCount(text.length);
      return;
    }

    setCount(0);
    let raf = 0;
    let timer = 0;
    let startTime = 0;
    let lastReported = 0;
    const msPerChar = 1000 / Math.max(12, speed);

    const step = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const next = Math.min(text.length, Math.floor(elapsed / msPerChar) + 1);
      if (next !== lastReported) {
        lastReported = next;
        setCount(next);
        if (next % 6 === 0 || next === text.length) {
          onProgressRef.current?.();
        }
      }
      if (next < text.length) {
        raf = requestAnimationFrame(step);
      }
    };

    if (delayMs > 0) {
      timer = window.setTimeout(() => {
        raf = requestAnimationFrame(step);
      }, delayMs);
    } else {
      raf = requestAnimationFrame(step);
    }

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, speed, delayMs, replayKey, reducedMotion]);

  const done = count >= text.length;
  const visible = done ? text : text.slice(0, count);

  return (
    <span className={className}>
      {render ? render(visible, done) : visible}
      {cursor && !done && (
        <span
          aria-hidden="true"
          className="inline-block w-[0.48em] h-[0.95em] ml-0.5 align-[-0.14em] rounded-[2px] animate-pulse"
          style={{ backgroundColor: 'var(--accent)' }}
        />
      )}
    </span>
  );
}
