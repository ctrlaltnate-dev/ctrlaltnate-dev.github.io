import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { PHOTOGRAPHY_IMAGES } from '../data/photographyGallery';
import { useApp } from '../context/AppContext';
import { StickySectionHeader } from './MotionPrimitives';

export function PhotographyShowcase() {
  const { language, data } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  const rowA = PHOTOGRAPHY_IMAGES.slice(0, 14);
  const rowB = PHOTOGRAPHY_IMAGES.slice(14, 28);

  // Only animate & promote GPU layers when this section is actually near/in the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '220px 0px', threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const renderTrack = (
    images: string[],
    direction: 'left' | 'right',
    durationSec: number
  ) => (
    <div
      className="relative w-full overflow-hidden pointer-events-none select-none"
      style={{ contain: 'layout paint style' }}
    >
      {/* Lightweight solid-edge gradient fades */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-12 sm:w-24 z-10"
        style={{ background: 'linear-gradient(to right, var(--bg) 0%, transparent 100%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-12 sm:w-24 z-10"
        style={{ background: 'linear-gradient(to left, var(--bg) 0%, transparent 100%)' }}
      />

      <div
        className="flex w-max gap-3 sm:gap-4"
        style={{
          animation: `${direction === 'left' ? 'photo-marquee-left' : 'photo-marquee-right'} ${durationSec}s linear infinite`,
          animationPlayState: inView ? 'running' : 'paused',
          willChange: inView ? 'transform' : 'auto',
          backfaceVisibility: 'hidden',
          transform: 'translate3d(0, 0, 0)',
        }}
      >
        {[...images, ...images].map((src, i) => (
          <div
            key={`${direction}-${i}`}
            className="relative h-[250px] sm:h-[310px] lg:h-[340px] aspect-[4/5] shrink-0 overflow-hidden rounded-2xl sm:rounded-3xl bg-black/20"
            style={{
              contain: 'layout paint style',
            }}
          >
            <img
              src={src}
              alt=""
              decoding="async"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="space-y-5 sm:space-y-7 pt-2">
      <StickySectionHeader
        eyebrow="PASSION & LENS"
        title={language === 'de' ? 'Fotografie' : 'Photography'}
        titleClassName="italic"
        icon={<Camera className="w-6 h-6 sm:w-7 sm:h-7 accent-text shrink-0" />}
        right={
          <a
            href={data.personalInfo.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile inline-flex items-center gap-1.5 font-mono-tech text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-wider accent-text shrink-0"
          >
            <span>@ctrlaltnate_</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        }
      />

      <p
        className="text-[14.5px] sm:text-[16px] leading-relaxed max-w-[64ch] m-0 -mt-2"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {language === 'de'
          ? 'Street- & Porträtfotografie aus Leidenschaft — eine laufende Auswahl meiner Lieblingsmomente.'
          : 'Street & portrait photography by passion — a continuous reel of favorite frames.'}
      </p>

      {/* Pure zero-JS-state ambient dual-row gallery (content-visibility placed ONLY here so sticky header works!) */}
      <div
        className="space-y-3 sm:space-y-4 -mx-4 sm:-mx-6 lg:-mx-8"
        style={{
          contentVisibility: 'auto',
          containIntrinsicSize: '700px',
        }}
      >
        {renderTrack(rowA, 'left', 72)}
        {renderTrack(rowB, 'right', 78)}
      </div>
    </section>
  );
}
