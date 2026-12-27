import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useApp } from '../context/AppContext';

/**
 * Digital 7-Segment / LED Dot-Matrix Pixel Spinner triggered on EN <-> DE switch.
 * Renders a 5×5 dot matrix where a bright chasing perimeter ring lights up sequentially.
 */
const RING_ORDER = [
  0, 1, 2, 3, 4,
  9, 14, 19, 24,
  23, 22, 21, 20,
  15, 10, 5,
];

// Simple 3x5 dot-matrix glyphs for E, N, D
const GLYPHS: Record<'E' | 'N' | 'D', number[]> = {
  E: [
    1, 1, 1,
    1, 0, 0,
    1, 1, 1,
    1, 0, 0,
    1, 1, 1,
  ],
  N: [
    1, 0, 1,
    1, 1, 1,
    1, 0, 1,
    1, 0, 1,
    1, 0, 1,
  ],
  D: [
    1, 1, 0,
    1, 0, 1,
    1, 0, 1,
    1, 0, 1,
    1, 1, 0,
  ],
};

function DotGlyph({ char }: { char: 'E' | 'N' | 'D' }) {
  const pattern = GLYPHS[char];
  return (
    <div className="grid grid-cols-3 gap-[3px]" aria-hidden="true">
      {pattern.map((on, i) => (
        <span
          key={i}
          className="w-[5px] h-[5px] rounded-[1.5px]"
          style={{
            backgroundColor: on ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
            boxShadow: on ? '0 0 6px rgba(var(--accent-rgb), 0.75)' : 'none',
          }}
        />
      ))}
    </div>
  );
}

export function LanguageSwitchLoader() {
  const { isLangSwitching, switchingToLang, theme } = useApp();
  const [rendered, setRendered] = useState(false);
  const [frame, setFrame] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLangSwitching) {
      setRendered(true);
    }
  }, [isLangSwitching]);

  // Animate fast chasing LED ring
  useEffect(() => {
    if (!rendered) return;
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % RING_ORDER.length);
    }, 52);
    return () => window.clearInterval(id);
  }, [rendered]);

  // GSAP enter / exit
  useEffect(() => {
    if (!rendered) return;
    const overlay = overlayRef.current;
    const card = cardRef.current;
    if (!overlay || !card) return;

    if (isLangSwitching) {
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.86, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.34, ease: 'expo.out' }
      );
    } else {
      const tl = gsap.timeline({ onComplete: () => setRendered(false) });
      tl.to(card, { opacity: 0, scale: 0.9, y: -8, duration: 0.28, ease: 'power2.in' }, 0);
      tl.to(overlay, { opacity: 0, duration: 0.52, ease: 'power3.out' }, 0.06);
    }
  }, [isLangSwitching, rendered]);

  if (!rendered) return null;

  const isLight = theme === 'light';
  const targetChars: Array<'E' | 'N' | 'D'> = switchingToLang === 'de' ? ['D', 'E'] : ['E', 'N'];

  return (
    <>
      {/* Full-screen dark/light flash curtain BELOW the Docks (z-[45] < z-50) */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="fixed inset-0 z-[45] pointer-events-none"
        style={{
          backgroundColor: isLight ? 'rgba(244, 246, 244, 0.96)' : 'rgba(4, 6, 5, 0.96)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          willChange: 'opacity',
        }}
      />

      {/* Centered Digital LED Dot-Matrix Spinner above everything */}
      <div
        role="status"
        aria-live="polite"
        aria-label={`Switching language to ${switchingToLang.toUpperCase()}`}
        className="fixed inset-0 z-[110] flex items-center justify-center pointer-events-none"
      >
        <div
          ref={cardRef}
          className="rounded-3xl border px-7 py-6 flex flex-col items-center gap-4"
          style={{
            background: isLight
              ? 'rgba(255, 255, 255, 0.86)'
              : 'rgba(10, 14, 11, 0.86)',
            borderColor: 'var(--accent-border)',
            boxShadow:
              '0 20px 52px rgba(0, 0, 0, 0.42), 0 0 32px rgba(var(--accent-rgb), 0.16), inset 0 1px 0 rgba(255,255,255,0.22)',
            willChange: 'transform, opacity',
          }}
        >
        {/* 5x5 Digital LED Dot-Matrix Spinner */}
        <div
          className="p-3 rounded-2xl border grid grid-cols-5 gap-[5px]"
          style={{
            backgroundColor: isLight ? 'rgba(11, 17, 12, 0.9)' : 'rgba(3, 5, 4, 0.92)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          {Array.from({ length: 25 }).map((_, idx) => {
            const ringPos = RING_ORDER.indexOf(idx);
            let intensity = 0;
            if (ringPos >= 0) {
              const dist = (frame - ringPos + RING_ORDER.length) % RING_ORDER.length;
              if (dist === 0) intensity = 1;
              else if (dist === 1) intensity = 0.72;
              else if (dist === 2) intensity = 0.45;
              else if (dist === 3) intensity = 0.24;
            }
            // Center pixel gentle pulse
            const isCenter = idx === 12;
            const dotColor =
              intensity > 0
                ? `rgba(var(--accent-rgb), ${intensity})`
                : isCenter
                ? 'rgba(var(--accent-rgb), 0.65)'
                : 'rgba(255, 255, 255, 0.08)';

            return (
              <span
                key={idx}
                className="w-[7px] h-[7px] rounded-[2px] transition-colors duration-75"
                style={{
                  backgroundColor: dotColor,
                  boxShadow:
                    intensity >= 0.72
                      ? '0 0 9px rgba(var(--accent-rgb), 0.9)'
                      : isCenter
                      ? '0 0 6px rgba(var(--accent-rgb), 0.5)'
                      : 'none',
                }}
              />
            );
          })}
        </div>

        {/* Dot-Matrix Language Code Readout (EN / DE) */}
        <div className="flex items-center gap-3">
          <DotGlyph char={targetChars[0]} />
          <DotGlyph char={targetChars[1]} />
        </div>

        <div
          className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.26em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          LOCALE · {switchingToLang === 'de' ? 'DEUTSCH' : 'ENGLISH'}
        </div>
      </div>
      </div>
    </>
  );
}
