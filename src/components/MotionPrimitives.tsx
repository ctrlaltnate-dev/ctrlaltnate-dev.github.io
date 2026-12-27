import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Code2, Server, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useInViewport } from '../hooks/useInViewport';

gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   SvgStrokeSwap — Draws Lucide SVG icons line-by-line via strokeDashoffset
   Replays whenever `iconKey` changes (e.g. Sun <-> Moon, Filter, Empty State)
   ========================================================================== */
export function SvgStrokeSwap({
  iconKey,
  children,
  className = '',
  duration = 0.48,
}: {
  iconKey: string;
  children: React.ReactNode;
  className?: string;
  duration?: number;
}) {
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const shapes = wrap.querySelectorAll<SVGGeometryElement>(
      'svg path, svg circle, svg line, svg polyline, svg polygon, svg rect'
    );
    const tl = gsap.timeline();

    shapes.forEach((shape, idx) => {
      let len = 0;
      try {
        len = shape.getTotalLength();
      } catch {
        return;
      }
      if (!len || !Number.isFinite(len)) return;
      gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(
        shape,
        {
          strokeDashoffset: 0,
          duration,
          ease: 'power2.out',
          clearProps: 'strokeDasharray,strokeDashoffset',
        },
        idx * 0.045
      );
    });

    gsap.fromTo(
      wrap,
      { scale: 0.78, rotate: -10, opacity: 0.5 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.7)', clearProps: 'transform' }
    );

    return () => {
      tl.kill();
    };
  }, [iconKey, duration]);

  return (
    <span ref={wrapRef} className={`inline-flex items-center justify-center ${className}`}>
      {children}
    </span>
  );
}

/* ==========================================================================
   AnimatedCollapse — Smooth GSAP scale + opacity expand on mount/key swap
   ========================================================================== */
export function AnimatedCollapse({
  contentKey,
  children,
  className = '',
}: {
  contentKey: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.96, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: 'expo.out', clearProps: 'transform' }
    );
  }, [contentKey]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ==========================================================================
   Scroll Progress Bar (GSAP smoothed)
   ========================================================================== */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      if (!barRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      gsap.to(barRef.current, {
        scaleX: next,
        duration: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full origin-left"
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, rgba(var(--accent-rgb), 0.25), var(--accent))',
          boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.6)',
        }}
      />
    </div>
  );
}

/* ==========================================================================
   Ambient Parallax Backdrop Orbs + Grid
   ========================================================================== */
export function AmbientBackdrop() {
  const { effectsEnabled } = useApp();
  const gridRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!effectsEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
      const y = window.scrollY;
      if (gridRef.current) {
        gridRef.current.style.backgroundPosition = `0px ${(-y * 0.08).toFixed(1)}px`;
      }
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, { y: y * 0.2, duration: 0.75, ease: 'power2.out', overwrite: 'auto' });
      }
      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, { y: -y * 0.16, duration: 0.75, ease: 'power2.out', overwrite: 'auto' });
      }
      if (orb3Ref.current) {
        gsap.to(orb3Ref.current, { y: -y * 0.1, duration: 0.75, ease: 'power2.out', overwrite: 'auto' });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [effectsEnabled]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div ref={gridRef} className="absolute inset-0 engineering-grid opacity-70" />
      <div
        ref={orb1Ref}
        className="fx-ambient absolute -top-[18vh] -left-[10vw] w-[54vw] max-w-[700px] aspect-square rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--orb-1) 0%, transparent 66%)',
          filter: 'blur(48px)',
        }}
      >
        <div className="w-full h-full rounded-full animate-float-orb" />
      </div>
      <div
        ref={orb2Ref}
        className="fx-ambient absolute top-[28vh] -right-[16vw] w-[50vw] max-w-[640px] aspect-square rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--orb-2) 0%, transparent 66%)',
          filter: 'blur(56px)',
        }}
      >
        <div
          className="w-full h-full rounded-full animate-float-orb"
          style={{ animationDelay: '-6s', animationDuration: '24s' }}
        />
      </div>
      <div
        ref={orb3Ref}
        className="fx-ambient absolute bottom-[-16vh] left-[28vw] w-[42vw] max-w-[540px] aspect-square rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--orb-3) 0%, transparent 68%)',
          filter: 'blur(48px)',
        }}
      />
    </div>
  );
}

/* ==========================================================================
   GSAP Scroll-Tracking Reveal — continuously follows scroll (enter, settle, exit)
   Objects rise & sharpen as you scroll in, then gently drift & fade as you pass.
   ========================================================================== */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 36,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Smooth continuous scroll-linked timeline: enter -> crisp center -> soft exit
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 98%',
          end: 'bottom 2%',
          scrub: 0.45,
        },
      });

      tl.fromTo(
        el,
        { opacity: 0.14, y, scale: 0.968 },
        { opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.28 }
      )
        .to(el, { opacity: 1, y: 0, scale: 1, duration: 0.48 })
        .to(el, { opacity: 0.22, y: -22, scale: 0.982, ease: 'power2.in', duration: 0.24 });
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}

/* ==========================================================================
   HeroRoleStage — Synchronized floating oversized Emoji + horizontal
   sliding headline word after "&" (single shared timer, zero desync!)
   ========================================================================== */
export interface HeroRoleItem {
  label: string;
  emoji: string;
}

export function HeroRoleStage({
  topLine,
  roles,
  intervalMs = 2900,
}: {
  topLine: string;
  roles: HeroRoleItem[];
  intervalMs?: number;
}) {
  const [idx, setIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const emojiRef = useRef<HTMLSpanElement>(null);
  const charsWrapRef = useRef<HTMLSpanElement>(null);
  const inView = useInViewport(rootRef, '120px 0px', true);

  const keySig = roles.map((r) => `${r.label}:${r.emoji}`).join('|');

  useEffect(() => {
    setIdx(0);
  }, [keySig]);

  // Full-row vertical Slot Machine roll whenever `idx` changes
  useEffect(() => {
    const wrap = charsWrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      wrap,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.62,
        ease: 'expo.out',
        overwrite: 'auto',
      }
    );

    if (emojiRef.current) {
      gsap.fromTo(
        emojiRef.current,
        { opacity: 0, scale: 0.84, y: 16, rotate: 4 },
        { opacity: 0.34, scale: 1, y: 0, rotate: 10, duration: 0.65, ease: 'power3.out', overwrite: 'auto' }
      );
    }
  }, [idx, keySig]);

  // Cycle cleanly to next role ONLY while Hero is visible on screen
  useEffect(() => {
    if (roles.length <= 1 || !inView) return;
    const id = window.setInterval(() => {
      const wrap = charsWrapRef.current;
      if (wrap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.to(wrap, {
          yPercent: -105,
          opacity: 0,
          duration: 0.32,
          ease: 'power3.in',
          onComplete: () => setIdx((p) => (p + 1) % roles.length),
        });
        if (emojiRef.current) {
          gsap.to(emojiRef.current, { opacity: 0, scale: 0.84, y: -14, duration: 0.28, ease: 'power2.in' });
        }
      } else {
        setIdx((p) => (p + 1) % roles.length);
      }
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [keySig, intervalMs, roles.length, inView]);

  const active = roles[idx] || roles[0];
  const topWords = topLine.trim().split(/\s+/);

  return (
    <div
      ref={rootRef}
      className="relative w-full min-w-0 overflow-visible"
      style={{ containerType: 'inline-size' }}
    >
      {/* Big Sculptural Headline — Desktop stacks Software / Engineer (huge!), Mobile stays 1 crisp line */}
      <h1
        className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em] m-0 text-center lg:text-left"
        style={{ fontSize: 'clamp(1.75rem, 11.2cqi, 6.2rem)' }}
      >
        <span
          className="block italic origin-center lg:origin-left px-1 lg:pl-0 lg:pr-3"
          style={{
            color: 'var(--ink)',
            transform: 'rotate(-0.8deg)',
          }}
        >
          {topWords.length >= 2 ? (
            <>
              <span className="lg:hidden whitespace-nowrap">{topLine}</span>
              <span className="hidden lg:block leading-[0.86] whitespace-nowrap">
                {topWords[0]}
              </span>
              <span className="hidden lg:block leading-[0.88] whitespace-nowrap">
                {topWords.slice(1).join(' ')}
              </span>
            </>
          ) : (
            <span className="whitespace-nowrap">{topLine}</span>
          )}
        </span>

        <span
          className="relative flex flex-nowrap items-baseline justify-center lg:justify-start gap-x-2 sm:gap-x-3 mt-1.5 sm:mt-2 origin-center lg:origin-left overflow-visible"
          style={{
            transform: 'rotate(0.5deg)',
            fontSize: 'clamp(1.5rem, 8.8cqi, 4.15rem)',
          }}
        >
          <span className="italic accent-text shrink-0 relative z-10">&amp;</span>
          <span className="relative inline-block overflow-visible min-w-0">
            {/* Huge soft watermark Emoji tucked behind the rolling slot line */}
            <span
              ref={emojiRef}
              aria-hidden="true"
              className="block pointer-events-none select-none absolute -right-8 -bottom-7 sm:-right-14 sm:-bottom-12 z-0 leading-none text-[88px] sm:text-[116px] will-change-transform"
              style={{
                opacity: 0.34,
                transform: 'rotate(10deg)',
                filter: 'saturate(0.9)',
              }}
            >
              {active.emoji}
            </span>

            {/* Slot Machine clip window — rolls the ENTIRE phrase up together on ONE line */}
            <span className="relative z-10 inline-block overflow-hidden align-bottom pr-2 sm:pr-4">
              <span
                ref={charsWrapRef}
                aria-label={active.label}
                className="inline-block italic accent-text whitespace-nowrap will-change-transform"
              >
                {active.label}
              </span>
            </span>
          </span>
        </span>
      </h1>
    </div>
  );
}

/* ==========================================================================
   HighlightUnderline — Real solid marker highlighter swipe behind text
   Sweeps left-to-right via GSAP on first load / view enter.
   Light mode: solid green (black/white ink) or solid black (bright green ink).
   Dark mode:  solid white (dark green/black ink) or solid dark green (white ink).
   ========================================================================== */
export function HighlightUnderline({
  children,
  delay = 0.35,
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: 'primary' | 'contrast';
  className?: string;
}) {
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.9, delay, ease: 'expo.out' }
    );
  }, [delay]);

  return (
    <span className={`hl-swipe hl-swipe--${variant} ${className}`}>
      <span ref={lineRef} aria-hidden="true" className="hl-swipe-bg" />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

/* ==========================================================================
   RotatingSlotWord — Continuously cycles factual nouns with smooth vertical
   slot-machine roll (expo.out) and subtle accent highlight color.
   ========================================================================== */
export function RotatingSlotWord({
  words,
  intervalMs = 2600,
  className = '',
}: {
  words: Array<string | { label: string; emoji?: string }>;
  intervalMs?: number;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const currentRef = useRef<HTMLSpanElement>(null);

  const normalized = words.map((w) => (typeof w === 'string' ? { label: w } : w));
  const keySig = normalized.map((w) => `${w.label}:${w.emoji || ''}`).join('|');

  useEffect(() => {
    setIdx(0);
  }, [keySig]);

  useEffect(() => {
    if (normalized.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      const el = currentRef.current;
      if (!el) {
        setIdx((p) => (p + 1) % normalized.length);
        return;
      }
      gsap.to(el, {
        y: '-115%',
        opacity: 0,
        duration: 0.36,
        ease: 'power2.in',
        onComplete: () => {
          setIdx((p) => (p + 1) % normalized.length);
          gsap.fromTo(
            el,
            { y: '115%', opacity: 0 },
            { y: '0%', opacity: 1, duration: 0.58, ease: 'expo.out' }
          );
        },
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [keySig, intervalMs, normalized.length]);

  const active = normalized[idx] || normalized[0];

  return (
    <span
      className={`relative inline-flex items-center overflow-hidden align-bottom px-1 ${className}`}
      style={{ height: '1.46em', lineHeight: '1.46em' }}
    >
      <span
        ref={currentRef}
        className="inline-flex items-center gap-2 font-bold accent-text whitespace-nowrap will-change-transform"
      >
        <span>{active.label}</span>
        {active.emoji && (
          <span className="text-[1.22em] leading-none not-italic" aria-hidden="true">
            {active.emoji}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-1 right-1 bottom-[0.1em] h-[2px] rounded-full opacity-70"
        style={{ backgroundColor: 'var(--accent)' }}
      />
    </span>
  );
}

/* ==========================================================================
   Clean Static Heading Text (keeps Resume/Education calm & readable)
   ========================================================================== */
export function SlotScrambleText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
  replayOnHover?: boolean;
  duration?: number;
}) {
  return <span className={className}>{text}</span>;
}

/* ==========================================================================
   HeroSlotHeadline — Random decode on first load + Slot-Machine roll on hover
   Reserved exclusively for the main Hero headline so it feels iconic & tactile
   without making the rest of the site dizzy.
   ========================================================================== */
const HERO_RANDOM_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function HeroSlotHeadline({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const [hovered, setHovered] = useState(false);
  const rafRef = useRef<number>(0);
  const rollRef = useRef<HTMLSpanElement>(null);
  const firstRunRef = useRef(false);

  // Subtle random settle once on first load
  useEffect(() => {
    if (firstRunRef.current) return;
    firstRunRef.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    const chars = Array.from(text);
    const start = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const locked = Math.floor(p * chars.length);
      const next = chars
        .map((ch, idx) => {
          if (ch === ' ' || ch === '-' || ch === '&' || ch === '·') return ch;
          if (idx < locked) return ch;
          return HERO_RANDOM_CHARS[(idx * 7 + Math.floor(now / 42)) % HERO_RANDOM_CHARS.length];
        })
        .join('');
      setDisplay(next);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [text]);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  // Smooth vertical slot-machine roll per word on hover
  const triggerSlotRoll = () => {
    setHovered(true);
    const container = rollRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const reels = container.querySelectorAll<HTMLElement>('[data-word-reel]');
    reels.forEach((reel, idx) => {
      gsap.fromTo(
        reel,
        { y: '0%' },
        {
          y: '-50%',
          duration: 0.62,
          delay: idx * 0.045,
          ease: 'expo.out',
          overwrite: 'auto',
        }
      );
    });
  };

  const words = display.split(' ');

  return (
    <span
      ref={rollRef}
      onMouseEnter={triggerSlotRoll}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex flex-wrap gap-x-[0.2em] gap-y-[0.04em] cursor-default ${className}`}
      aria-label={text}
      data-hovered={hovered ? 'true' : 'false'}
    >
      {words.map((word, wIdx) => (
        <span
          key={`${wIdx}-${word.length}`}
          className="inline-block overflow-hidden align-top pr-[0.12em]"
          style={{ height: '1.12em', lineHeight: '1.12em' }}
        >
          <span
            data-word-reel
            className="flex flex-col will-change-transform"
          >
            <span className="block" style={{ height: '1.12em', lineHeight: '1.12em' }}>
              {word}
            </span>
            <span
              className="block"
              aria-hidden="true"
              style={{ height: '1.12em', lineHeight: '1.12em' }}
            >
              {word}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}

/* ==========================================================================
   Slot-Machine / Odometer Number (GSAP expo.out vertical digit reels)
   Uses exact em units (-N * 1.18em) so digits always land dead-center.
   ========================================================================== */
export function OdometerNumber({
  value,
  className = '',
  replayOnHover = true,
}: {
  value: string;
  className?: string;
  replayOnHover?: boolean;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const triggeredRef = useRef(false);

  const runSpin = (force = false) => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!force && triggeredRef.current) return;
    triggeredRef.current = true;

    const reels = el.querySelectorAll<HTMLElement>('.odometer-reel');
    reels.forEach((reel, idx) => {
      const steps = Number(reel.dataset.steps || '0');
      if (steps <= 0) return;
      gsap.fromTo(
        reel,
        { y: '0em' },
        {
          y: `${-steps * 1.18}em`,
          duration: 1.15 + idx * 0.12,
          delay: idx * 0.05,
          ease: 'expo.out',
          overwrite: 'auto',
        }
      );
    });
  };

  useEffect(() => {
    triggeredRef.current = false;
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runSpin(false);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  const chars = Array.from(value);

  return (
    <span
      ref={containerRef}
      onMouseEnter={replayOnHover ? () => runSpin(true) : undefined}
      className={`inline-flex items-baseline ${className}`}
      aria-label={value}
    >
      {chars.map((char, idx) => {
        const isDigit = /[0-9]/.test(char);
        if (!isDigit) {
          return (
            <span
              key={`${idx}-${char}`}
              className="inline-flex items-center px-[0.03em]"
              style={{
                height: '1.18em',
                lineHeight: '1.18em',
                minWidth: char === ' ' ? '0.28em' : undefined,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        }

        const target = Number(char);
        const spins = 8 + (idx % 3) * 2;
        const sequence: number[] = [];
        for (let i = 0; i < spins; i++) {
          sequence.push((target + spins - i) % 10);
        }
        sequence.push(target);

        return (
          <span key={`${idx}-${char}`} className="odometer-slot" aria-hidden="true">
            <span
              className="odometer-reel"
              data-steps={spins}
              style={{ transform: `translateY(${-spins * 1.18}em)` }}
            >
              {sequence.map((d, dIdx) => (
                <span key={dIdx} className="odometer-digit">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/* ==========================================================================
   Scroll-Velocity Highlight Marquee Ribbon (Bold Display + Crisp SVG Icons)
   ========================================================================== */
export interface MarqueeHighlightItem {
  label: string;
  meta?: string;
  icon: React.ReactNode;
  accent?: boolean;
}

export function VelocityMarquee({ items }: { items: MarqueeHighlightItem[] }) {
  const { effectsEnabled } = useApp();
  const skewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!effectsEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const velocity = y - lastY;
      lastY = y;
      const targetSkew = Math.max(-8, Math.min(8, velocity * 0.14));
      if (skewRef.current) {
        gsap.to(skewRef.current, {
          skewX: targetSkew,
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto',
          onComplete: () => {
            if (skewRef.current) {
              gsap.to(skewRef.current, { skewX: 0, duration: 0.55, ease: 'power3.out' });
            }
          },
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [effectsEnabled]);

  const doubled = [...items, ...items];
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef, '120px 0px', true);

  return (
    <div
      ref={containerRef}
      className="marquee-container relative overflow-hidden py-4 select-none"
      style={{ contain: 'layout paint style' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-20"
        style={{ background: 'linear-gradient(to right, var(--bg) 0%, transparent 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-20"
        style={{ background: 'linear-gradient(to left, var(--bg) 0%, transparent 100%)' }}
      />
      <div ref={skewRef} className="relative z-10" style={{ willChange: inView ? 'transform' : 'auto' }}>
        <div
          className="marquee-track flex items-center gap-6 sm:gap-8"
          style={{
            animation: 'marqueeScroll 34s linear infinite',
            animationPlayState: inView ? 'running' : 'paused',
          }}
        >
          {doubled.map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 sm:gap-8 whitespace-nowrap shrink-0">
              <div
                className="btn-tactile lg-skill-card flex items-center gap-3 px-4 py-2.5 rounded-2xl border"
                style={{
                  borderColor: item.accent ? 'var(--accent-border)' : 'var(--border)',
                  backgroundColor: item.accent ? 'var(--accent-soft)' : undefined,
                }}
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: item.accent ? 'var(--accent)' : 'var(--accent-soft)',
                    color: item.accent ? 'var(--accent-ink)' : 'var(--accent)',
                  }}
                >
                  {item.icon}
                </span>
                <div className="flex flex-col leading-none">
                  <span
                    className="font-display italic font-black uppercase tracking-tight text-[23px] sm:text-[26px]"
                    style={{ color: item.accent ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {item.label}
                  </span>
                  {item.meta && (
                    <span
                      className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] mt-0.5"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {item.meta}
                    </span>
                  )}
                </div>
              </div>
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: 'var(--accent)', opacity: 0.55 }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillsMarquee({
  items,
}: {
  items: { name: string; icon: string; category: string }[];
}) {
  const { theme } = useApp();
  if (items.length === 0) return null;

  // 2 staggered rows gliding smoothly in opposite directions
  const rowA = items.filter((_, i) => i % 2 === 0);
  const rowB = items.filter((_, i) => i % 2 === 1);

  const buildTrack = (list: typeof items, rowKey: string) => {
    const safeList = list.length > 0 ? list : items;
    const loopItems =
      safeList.length < 5
        ? [...safeList, ...safeList, ...safeList, ...safeList]
        : [...safeList, ...safeList];

    return loopItems.map((item, i) => {
      const isDarkSvg = item.name.toLowerCase() === 'vercel';
      return (
        <div
          key={`${rowKey}-${item.name}-${i}`}
          className="shrink-0"
          style={{
            animation: `floatGentle ${4.5 + (i % 3) * 0.9}s ease-in-out ${-(i % 4) * 0.8}s infinite`,
          }}
        >
          <div className="lg-skill-card btn-tactile rounded-3xl px-5 py-4 min-w-[196px] sm:min-w-[220px] flex items-center gap-4 cursor-default">
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 p-2.5 border"
              style={{
                borderColor:
                  theme === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(11,17,12,0.08)',
                backgroundColor:
                  isDarkSvg && theme === 'dark'
                    ? 'rgba(255, 255, 255, 0.92)'
                    : theme === 'dark'
                    ? 'rgba(255, 255, 255, 0.08)'
                    : 'rgba(255, 255, 255, 0.65)',
              }}
            >
              <img
                src={item.icon}
                alt={item.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-[24px] sm:text-[26px] font-bold leading-none truncate">
                {item.name}
              </div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.12em] mt-1.5 truncate"
                style={{ color: 'var(--ink-muted)' }}
              >
                {item.category}
              </div>
            </div>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="relative py-12 sm:py-16 overflow-x-clip">
      {/* Solid-toned emerald Tech backdrop with bold crisp PCB lines & geometric bands (NO dots!) */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[100vw] pointer-events-none overflow-hidden"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(125deg, #061409 0%, #0b2c13 38%, #103d1a 52%, #07190c 100%)'
              : 'linear-gradient(125deg, #dff5e4 0%, #b7efc4 42%, #9de6af 58%, #e4f7e8 100%)',
        }}
      >
        {/* Bold crisp diagonal tech ribbons so water-drop LiquidGlass refraction pops unmistakably! */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Glowing broad geometric ribbons */}
          <path
            d="M-80 320 L380 -40 L480 -40 L20 320 Z"
            fill="var(--accent)"
            fillOpacity={theme === 'dark' ? '0.2' : '0.28'}
          />
          <path
            d="M520 360 L980 -40 L1060 -40 L600 360 Z"
            fill={theme === 'dark' ? '#ffffff' : 'var(--accent)'}
            fillOpacity={theme === 'dark' ? '0.1' : '0.22'}
          />
          <path
            d="M1080 360 L1520 -20 L1580 -20 L1140 360 Z"
            fill="var(--accent)"
            fillOpacity={theme === 'dark' ? '0.26' : '0.32'}
          />

          {/* Crisp PCB circuit highway lines */}
          <g
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={theme === 'dark' ? '0.52' : '0.58'}
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M0 78 H210 L250 118 H470 L515 78 H760" />
            <path d="M680 282 H940 L985 236 H1220 L1265 282 H1440" />
            <path d="M120 264 H380 L430 214 H640" />
            <path d="M840 94 H1100 L1145 140 H1440" />
          </g>

          {/* Circuit pad rings */}
          <g
            fill={theme === 'dark' ? '#061409' : '#dff5e4'}
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeOpacity={theme === 'dark' ? '0.7' : '0.75'}
          >
            <circle cx="210" cy="78" r="6" />
            <circle cx="470" cy="118" r="6" />
            <circle cx="760" cy="78" r="7" />
            <circle cx="380" cy="264" r="6" />
            <circle cx="640" cy="214" r="7" />
            <circle cx="940" cy="282" r="6" />
            <circle cx="1100" cy="94" r="6" />
            <circle cx="1265" cy="282" r="7" />
          </g>

          {/* Large subtle tech concentric arcs */}
          <circle
            cx="720"
            cy="180"
            r="140"
            fill="none"
            stroke={theme === 'dark' ? '#ffffff' : 'var(--accent)'}
            strokeOpacity={theme === 'dark' ? '0.16' : '0.26'}
            strokeWidth="2"
          />
          <circle
            cx="720"
            cy="180"
            r="230"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={theme === 'dark' ? '0.22' : '0.3'}
            strokeWidth="1.5"
            strokeDasharray="10 10"
          />
        </svg>

        {/* Soft top/bottom fade into page canvas */}
        <div
          className="absolute inset-x-0 top-0 h-14"
          style={{
            background: 'linear-gradient(to bottom, var(--bg), transparent)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-14"
          style={{
            background: 'linear-gradient(to top, var(--bg), transparent)',
          }}
        />
      </div>

      {/* Left/Right soft scrim overlays (NO mask-image so backdrop-filter on every card stays LIVE!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-20"
        style={{
          background: 'linear-gradient(to right, var(--bg), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-20"
        style={{
          background: 'linear-gradient(to left, var(--bg), transparent)',
        }}
      />

      {/* Clean 2-row opposite-direction floating Smoked Frost droplet skill cards */}
      <div className="relative z-10 space-y-6">
        <div className="marquee-container overflow-hidden py-2">
          <div className="marquee-track flex items-center gap-5" style={{ animationDuration: '34s' }}>
            {buildTrack(rowA, 'rA')}
          </div>
        </div>
        {rowB.length > 0 && (
          <div className="marquee-container overflow-hidden py-2">
            <div
              className="marquee-track-ltr flex items-center gap-5"
              style={{ animationDuration: '40s' }}
            >
              {buildTrack(rowB, 'rB')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   Self-drawing ECG / PCB Trace SVG
   ========================================================================== */
export function CircuitTraceSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 54H138L154 54L166 44L176 54H208L222 18L238 82L254 32L266 54H306L322 40L338 54H404L420 54L434 26L448 76L460 44L472 54H560"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeOpacity="0.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="trace-self-draw"
        style={{
          filter: 'drop-shadow(0 0 8px rgba(var(--accent-rgb), 0.35))',
        }}
      />
    </svg>
  );
}

/* ==========================================================================
   Animated Service Icon Glyph
   ========================================================================== */
export function ServiceGlyph({ type }: { type: 'iot' | 'programming' | 'it-systems' | 'software-tools' }) {
  return (
    <div
      className="relative flex items-center justify-center w-12 h-12 rounded-2xl border shrink-0"
      style={{
        backgroundColor: 'var(--accent-soft)',
        borderColor: 'var(--accent-border)',
        color: 'var(--accent)',
      }}
    >
      <span
        className="absolute inset-0 rounded-2xl border animate-spin-slow opacity-25"
        style={{
          borderColor: 'var(--accent)',
          borderStyle: 'dashed',
          animationDuration: '30s',
        }}
        aria-hidden="true"
      />
      {type === 'iot' && <Cpu className="w-5 h-5" strokeWidth={1.8} />}
      {type === 'programming' && <Code2 className="w-5 h-5" strokeWidth={1.8} />}
      {type === 'it-systems' && <Server className="w-5 h-5" strokeWidth={1.8} />}
      {type === 'software-tools' && <Wrench className="w-5 h-5" strokeWidth={1.8} />}
    </div>
  );
}

/* ==========================================================================
   Scroll-Drawn Vertical Timeline Spine (GSAP scrubbed)
   ========================================================================== */
export function ScrollSpine({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    const fill = fillRef.current;
    if (!el || !fill) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.25,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div
      className="absolute left-[9px] sm:left-[18px] top-0 bottom-0 w-[2px] pointer-events-none rounded-full"
      style={{ backgroundColor: 'var(--border)' }}
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className="w-full h-full origin-top rounded-full"
        style={{
          transform: 'scaleY(0)',
          backgroundColor: 'var(--accent)',
          boxShadow: '0 0 8px rgba(var(--accent-rgb), 0.45)',
        }}
      />
    </div>
  );
}

/* ==========================================================================
   StickySectionHeader — Site-wide frosted blurred sticky heading with soft
   transparent bottom gradient fade so scrolling cards dissolve smoothly under it!
   ========================================================================== */
export function StickySectionHeader({
  icon,
  title,
  eyebrow,
  right,
  titleClassName = '',
}: {
  icon?: React.ReactNode;
  title: string;
  eyebrow?: string;
  right?: React.ReactNode;
  titleClassName?: string;
}) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = sentinelRef.current;
      if (!el) return;
      const dockOffset = window.innerWidth >= 768 ? 84 : 62;
      setStuck(el.getBoundingClientRect().top <= dockOffset + 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="h-0 -mb-4 sm:-mb-6" aria-hidden="true" />
      {/* ONE single continuous full-viewport frosted gradient canopy behind BOTH Dock + Heading (zero seam!) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[182px] md:h-[214px] z-[19] pointer-events-none transition-opacity duration-250"
        style={{
          opacity: stuck ? 1 : 0,
          background:
            'linear-gradient(to bottom, rgba(var(--bg-rgb), 0.98) 0%, rgba(var(--bg-rgb), 0.92) 60%, rgba(var(--bg-rgb), 0) 100%)',
          backdropFilter: 'blur(22px) saturate(120%)',
          WebkitBackdropFilter: 'blur(22px) saturate(120%)',
          maskImage: 'linear-gradient(to bottom, #000 68%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 68%, transparent 100%)',
        }}
      />

      <div className="sticky top-[62px] md:top-[84px] z-20 pt-3 pb-6 -mb-2">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4">
          <div className="min-w-0">
            {eyebrow && (
              <div className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] accent-text mb-1">
                {eyebrow}
              </div>
            )}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {icon}
              <h2
                className={`font-display text-[28px] sm:text-5xl font-black uppercase tracking-tight m-0 leading-none ${titleClassName}`}
              >
                {title}
              </h2>
            </div>
          </div>
          {right && <div className="shrink-0">{right}</div>}
        </div>
      </div>
    </>
  );
}
