import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AppProvider, useApp } from './context/AppContext';
import { GlassConfigProvider } from './context/GlassConfigContext';
import {
  AmbientBackdrop,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { NavigationChrome } from './components/NavigationChrome';
import { LanguageSwitchLoader } from './components/LanguageSwitchLoader';
import { ThemeSwitchCurtain } from './components/ThemeSwitchCurtain';
import { AboutView } from './views/AboutView';
import { ResumeView } from './views/ResumeView';
import { PortfolioView } from './views/PortfolioView';
import { DevTerminal } from './components/overlays/DevTerminal';
import { PortfolioAIAgent } from './components/overlays/PortfolioAIAgent';
import { HireDialog } from './components/overlays/HireDialog';
import { AwardViewer, ProjectViewer } from './components/overlays/DetailViewers';

function PortfolioShell() {
  const {
    activeTab,
    setActiveTab,
    revealEpoch,
    data,
    effectsEnabled,
    selectedProject,
    selectedAward,
    isTerminalOpen,
    isAIAgentOpen,
    isHireOpen,
    setIsHireOpen,
    setIsTerminalOpen,
  } = useApp();
  const shellRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const initialMountRef = useRef(true);

  const hasActiveOverlay = Boolean(
    selectedProject || selectedAward || isTerminalOpen || isAIAgentOpen || isHireOpen
  );

  // Smooth continuous scroll via Lenis
  useEffect(() => {
    if (!effectsEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [effectsEnabled]);

  // Bulletproof scroll lock for Desktop, iOS Safari, Android Chrome & Lenis
  // whenever ANY modal/popup/terminal/AI overlay is open.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!hasActiveOverlay) {
      lenis?.start();
      return;
    }

    lenis?.stop();
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';

    const preventBgScroll = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-lenis-prevent]')) return;
      e.preventDefault();
    };

    window.addEventListener('wheel', preventBgScroll, { passive: false });
    window.addEventListener('touchmove', preventBgScroll, { passive: false });

    return () => {
      window.removeEventListener('wheel', preventBgScroll);
      window.removeEventListener('touchmove', preventBgScroll);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      lenisRef.current?.start();
    };
  }, [hasActiveOverlay]);

  // Silky opening fade-in curtain + dock glide on first load
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: 0.42, ease: 'power2.out', clearProps: 'opacity' },
      0
    );

    const header = el.querySelector('header');
    if (header) {
      tl.fromTo(
        header,
        { opacity: 0, y: -18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        },
        0.08
      );
    }
  }, []);

  // Always snap scroll back to the very top on every tab switch (Lenis + native fallback)
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab]);

  // Smooth GSAP page transition on tab switch
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (initialMountRef.current) {
      initialMountRef.current = false;
      // Avoid double opacity fade on initial load so Hero WebGL LiquidGlass
      // fades in cleanly as already-rendered glass without transparent flash.
      return;
    }

    gsap.fromTo(
      view,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.56,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        onComplete: () => ScrollTrigger.refresh(),
      }
    );

    // Stagger cards & articles in one by one smoothly whenever view switches
    const cards = view.querySelectorAll<HTMLElement>('article, [data-project-card]');
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28, scale: 0.965 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.085,
          delay: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    }

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(t);
  }, [activeTab, revealEpoch]);

  return (
    <div ref={shellRef} className="relative min-h-screen w-full overflow-x-clip">
      <ScrollProgressBar />
      <AmbientBackdrop />
      <ThemeSwitchCurtain />
      <NavigationChrome />

      <main className="mx-auto w-full max-w-[1280px] px-3.5 sm:px-6 lg:px-8 pt-[76px] md:pt-[108px] pb-mobile-dock">
        <div ref={viewRef} key={`${activeTab}-${revealEpoch}`}>
          {activeTab === 'About' && <AboutView />}
          {activeTab === 'Resume' && <ResumeView />}
          {activeTab === 'Portfolio' && <PortfolioView />}
        </div>

        <footer
          className="mt-12 sm:mt-20 pt-6 sm:pt-8 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 font-mono-tech text-[11px] sm:text-[11.5px]"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-display italic font-black text-[18px] tracking-tight" style={{ color: 'var(--ink)' }}>
              CTRLALT<span className="accent-text">NATE</span>
              <span className="accent-text animate-underscore-blink" aria-hidden="true">_</span>
            </span>
            <span>·</span>
            <span>
              © {new Date().getFullYear()} {data.personalInfo.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('Portfolio')}
              className="btn-tactile hover:text-[var(--accent)] cursor-pointer"
            >
              Portfolio
            </button>
            <button
              type="button"
              onClick={() => setIsTerminalOpen(true)}
              className="btn-tactile hover:text-[var(--accent)] cursor-pointer"
            >
              CLI (`)
            </button>
            <button
              type="button"
              onClick={() => setIsHireOpen(true)}
              className="btn-tactile hover:text-[var(--accent)] cursor-pointer"
            >
              {data.personalInfo.email}
            </button>
          </div>
        </footer>
      </main>

      {/* Minimalist LiquidGlass Overlays */}
      <DevTerminal />
      <PortfolioAIAgent />
      <HireDialog />
      <ProjectViewer />
      <AwardViewer />
      <LanguageSwitchLoader />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <GlassConfigProvider>
        <PortfolioShell />
      </GlassConfigProvider>
    </AppProvider>
  );
}
