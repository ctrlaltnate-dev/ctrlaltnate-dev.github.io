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
  /** Kept for API compatibility */
  speed?: number;
  /** Initial delay before reveal starts (ms) */
  delayMs?: number;
  /** Changing this key restarts reveal (e.g. when a modal reopens) */
  replayKey?: string | number;
  /** Optional custom renderer for the revealed text substring */
  render?: (visibleText: string, done: boolean) => React.ReactNode;
  /** Called while revealing so scroll containers can follow smoothly */
  onProgress?: () => void;
  /** Show subtle blinking cursor while revealing */
  cursor?: boolean;
  className?: string;
}

/**
 * Snappy line-by-line text reveal (replaces slow character-by-character typing).
 */
export function TypewriterText({
  text,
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

  const lines = text.split('\n');
  const [visibleLines, setVisibleLines] = useState<number>(() =>
    reducedMotion ? lines.length : lines.length <= 1 ? 1 : 0
  );
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    if (reducedMotion || !text) {
      setVisibleLines(lines.length);
      return;
    }

    if (lines.length <= 1) {
      const t = window.setTimeout(() => {
        setVisibleLines(1);
        onProgressRef.current?.();
      }, delayMs);
      return () => window.clearTimeout(t);
    }

    setVisibleLines(0);
    let idx = 0;
    let intervalId = 0;
    const startTimer = window.setTimeout(() => {
      idx = 1;
      setVisibleLines(1);
      onProgressRef.current?.();
      intervalId = window.setInterval(() => {
        idx += 1;
        setVisibleLines(idx);
        onProgressRef.current?.();
        if (idx >= lines.length) {
          window.clearInterval(intervalId);
        }
      }, 45);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, delayMs, replayKey, reducedMotion, lines.length]);

  const done = visibleLines >= lines.length;
  const visible = done ? text : lines.slice(0, visibleLines).join('\n');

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
