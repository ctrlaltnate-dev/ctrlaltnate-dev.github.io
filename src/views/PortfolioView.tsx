import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Bluetooth,
  Cpu,
  ExternalLink,
  LayoutGrid,
  RotateCcw,
  Search,
  SearchX,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PortfolioCategory } from '../types/portfolio';
import { PROJECT_TECH_STACK } from '../data/projectTechStack';
import { OdometerNumber, Reveal, SvgStrokeSwap } from '../components/MotionPrimitives';

const CATEGORIES: { id: PortfolioCategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'ALL', icon: LayoutGrid },
  { id: 'IOT', icon: Cpu },
  { id: 'AI', icon: Sparkles },
  { id: 'RFID', icon: Wifi },
  { id: 'BLE', icon: Bluetooth },
];

export function PortfolioView() {
  const {
    data,
    t,
    portfolioCategory,
    setPortfolioCategory,
    searchQuery,
    setSearchQuery,
    setSelectedProject,
  } = useApp();

  const filterTrackRef = useRef<HTMLDivElement>(null);
  const filterPillRef = useRef<HTMLSpanElement>(null);
  const filterBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const resultsRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.projectsData.filter((project) => {
      const catMatch =
        portfolioCategory === 'ALL' ||
        project.category.toLowerCase().includes(portfolioCategory.toLowerCase()) ||
        project.title.toLowerCase().includes(portfolioCategory.toLowerCase());

      if (!catMatch) return false;
      if (!q) return true;

      const stackText =
        PROJECT_TECH_STACK[project.id]?.groups
          .flatMap((g) => g.items.map((i) => i.name))
          .join(' ')
          .toLowerCase() || '';

      return (
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        stackText.includes(q)
      );
    });
  }, [data.projectsData, portfolioCategory, searchQuery]);

  // Smooth GSAP sliding pill inside category filter bar (also responds to resize)
  useLayoutEffect(() => {
    const syncPill = (immediate = false) => {
      const track = filterTrackRef.current;
      const pill = filterPillRef.current;
      const activeBtn = filterBtnRefs.current[portfolioCategory];
      if (!track || !pill || !activeBtn) return;

      const tRect = track.getBoundingClientRect();
      const bRect = activeBtn.getBoundingClientRect();
      const target = {
        x: bRect.left - tRect.left,
        y: bRect.top - tRect.top,
        width: bRect.width,
        height: bRect.height,
      };
      if (immediate) {
        gsap.set(pill, target);
      } else {
        gsap.to(pill, {
          ...target,
          duration: 0.48,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      }
    };

    syncPill(false);
    const onResize = () => syncPill(true);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [portfolioCategory]);

  // Smooth scale/expand transition every time search or filter updates results
  useEffect(() => {
    const el = resultsRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = el.querySelectorAll<HTMLElement>('[data-project-card]');
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 22, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.64,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    } else {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.95, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.58, ease: 'expo.out', clearProps: 'transform' }
      );
    }
  }, [portfolioCategory, searchQuery]);

  const resetAll = () => {
    setPortfolioCategory('ALL');
    setSearchQuery('');
  };

  const resultKey = filtered.length === 0 ? 'empty' : filtered.map((p) => p.id).join('-');

  return (
    <div className="space-y-10 md:space-y-12">
      {/* Header */}
      <Reveal>
        <section className="pt-2 space-y-2">
          <div className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] accent-text">
            ARCHIVE · {data.projectsData.length} CASE STUDIES
          </div>
          <h1 className="font-display italic text-[40px] sm:text-6xl font-black uppercase tracking-tight m-0 leading-[0.96]">
            {t.portfolio.title}
          </h1>
          <p className="text-[14.5px] sm:text-[16px] m-0 max-w-[60ch] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {t.portfolio.subtitle}
          </p>
        </section>
      </Reveal>

      {/* Filter + Search Bar — Full capsule on desktop, soft rounded on mobile */}
      <Reveal>
        <section className="lg-surface rounded-[28px] lg:rounded-full p-2.5 sm:p-3 lg:px-3.5 lg:py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 overflow-hidden">
          <div ref={filterTrackRef} className="relative flex flex-wrap items-center gap-1 sm:gap-1.5">
            <span
              ref={filterPillRef}
              aria-hidden="true"
              className="absolute left-0 top-0 rounded-full pointer-events-none"
              style={{
                backgroundColor: 'var(--accent)',
                boxShadow: '0 0 22px rgba(var(--accent-rgb), 0.36)',
              }}
            />
            {CATEGORIES.map(({ id: cat, icon: Icon }) => {
              const active = portfolioCategory === cat;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    filterBtnRefs.current[cat] = el;
                  }}
                  type="button"
                  onClick={() => setPortfolioCategory(cat)}
                  className={`group btn-tactile relative z-10 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full font-mono-tech text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] cursor-pointer transition-all duration-250 ${
                    active
                      ? ''
                      : 'hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:-translate-y-[1px]'
                  }`}
                  style={{
                    color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'scale-110'
                        : 'opacity-75 group-hover:opacity-100 group-hover:scale-115 group-hover:-rotate-12'
                    }`}
                  />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto min-w-0">
            <div className="relative flex-1 lg:w-72 min-w-0">
              <span
                className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none inline-flex"
                style={{ color: searchQuery ? 'var(--accent)' : 'var(--ink-muted)' }}
              >
                <SvgStrokeSwap iconKey={searchQuery ? 'searching' : 'idle'}>
                  <Search className="w-4 h-4" />
                </SvgStrokeSwap>
              </span>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.portfolio.searchPlaceholder}
                className="w-full rounded-full border pl-10 pr-10 py-2.5 text-[13.5px] outline-none transition-all duration-250 focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(var(--accent-rgb),0.14)]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: searchQuery ? 'var(--accent-border)' : 'var(--border)',
                  color: 'var(--ink)',
                }}
              />

              {searchQuery && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.portfolio.clearSearch}
                    className="btn-close-x w-7 h-7 border-transparent"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <span className="font-mono-tech text-[11.5px] whitespace-nowrap shrink-0 flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
              <OdometerNumber value={String(filtered.length)} replayOnHover={false} />
              <span>{t.portfolio.results}</span>
            </span>
          </div>
        </section>
      </Reveal>

      {/* Clean Tag-First Project Cards (NO clunky white bar over images!) */}
      <div ref={resultsRef} key={resultKey} className="min-h-[260px]">
        {filtered.length === 0 ? (
          <div className="lg-surface rounded-[32px] p-12 sm:p-14 text-center space-y-4">
            <div
              className="w-16 h-16 rounded-3xl border mx-auto flex items-center justify-center"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <SvgStrokeSwap iconKey={`empty-${searchQuery.length}`} duration={0.55}>
                <SearchX className="w-7 h-7" strokeWidth={1.7} />
              </SvgStrokeSwap>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase m-0">
              {t.portfolio.emptyTitle}
            </h2>
            <p className="text-[15px] m-0 max-w-[46ch] mx-auto" style={{ color: 'var(--ink-secondary)' }}>
              {t.portfolio.emptyDesc}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-mono-tech text-[11px] font-semibold uppercase cursor-pointer"
              style={{
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
                backgroundColor: 'var(--accent-soft)',
              }}
            >
              <SvgStrokeSwap iconKey="reset-icon" duration={0.42}>
                <RotateCcw className="w-3.5 h-3.5" />
              </SvgStrokeSwap>
              <span>{t.portfolio.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const tags = PROJECT_TECH_STACK[project.id]?.shortTags || [];
              return (
                <div
                  key={project.id}
                  data-project-card
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="lg-surface lg-surface-interactive rounded-[28px] overflow-hidden flex flex-col text-left group cursor-pointer h-full w-full"
                >
                  {/* Pure unobstructed photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Clean tags + typography underneath */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase tracking-wider border"
                            style={{
                              borderColor: 'var(--accent-border)',
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h2 className="font-display text-[28px] font-bold leading-[1.06] m-0">
                        {project.title}
                      </h2>
                      <p
                        className="text-[14.5px] leading-relaxed m-0 line-clamp-3"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div
                      className="pt-4 border-t flex items-center justify-between gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <span className="inline-flex items-center gap-1.5 accent-text">
                        <span>{t.portfolio.viewCaseStudy}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10.5px] font-bold tracking-wider transition-transform duration-200 hover:scale-[1.03] shrink-0"
                          style={{
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-ink)',
                          }}
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" strokeWidth={2.5} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
