import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Bot,
  Briefcase,
  Calendar,
  Facebook,
  FileText,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Send,
  SlidersHorizontal,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useGlassConfig } from '../context/GlassConfigContext';
import { DOCK_BLUR_AMOUNT } from '../lib/glassPreset';
import type { ActiveTab } from '../types/portfolio';
import { SvgStrokeSwap } from './MotionPrimitives';

export function NavigationChrome() {
  const {
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    setIsTerminalOpen,
    setIsAIAgentOpen,
    setIsHireOpen,
    data,
    t,
  } = useApp();

  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const [mobileDockDocked, setMobileDockDocked] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [contactMounted, setContactMounted] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const menuCardRef = useRef<HTMLDivElement>(null);
  const contactCardRef = useRef<HTMLDivElement>(null);
  const mobileDockFrameRef = useRef<HTMLDivElement>(null);
  const { config: glassCfg } = useGlassConfig();

  // Watch scroll on mobile: frameless at top, GSAP pops frosted Dock frame once past portrait socials!
  useEffect(() => {
    let raf = 0;
    const evaluate = () => {
      raf = 0;
      if (mobileSettingsOpen || mobileContactOpen) {
        setMobileDockDocked(true);
        return;
      }
      if (activeTab === 'About') {
        const anchor = document.querySelector<HTMLElement>('[data-hero-socials]');
        if (anchor) {
          setMobileDockDocked(anchor.getBoundingClientRect().bottom <= 88);
          return;
        }
      }
      setMobileDockDocked(window.scrollY > 48);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeTab, mobileSettingsOpen, mobileContactOpen]);

  // Smooth GSAP animation for Mobile Dock frosted pill frame appearing / disappearing on scroll
  useEffect(() => {
    const frame = mobileDockFrameRef.current;
    if (!frame) return;
    gsap.killTweensOf(frame);
    if (mobileDockDocked) {
      gsap.to(frame, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.48,
        ease: 'expo.out',
      });
    } else {
      gsap.to(frame, {
        opacity: 0,
        scale: 0.96,
        y: -6,
        duration: 0.34,
        ease: 'power2.out',
      });
    }
  }, [mobileDockDocked]);

  // Mount / animate mobile Contact Card sheet
  useEffect(() => {
    if (mobileContactOpen) setContactMounted(true);
  }, [mobileContactOpen]);

  useEffect(() => {
    if (!contactMounted) return;
    const card = contactCardRef.current;
    if (!card) return;
    if (mobileContactOpen) {
      gsap.killTweensOf(card);
      gsap.fromTo(
        card,
        { opacity: 0, y: -14, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'expo.out' }
      );
    } else {
      gsap.killTweensOf(card);
      gsap.to(card, {
        opacity: 0,
        y: -10,
        scale: 0.96,
        duration: 0.24,
        ease: 'power2.in',
        onComplete: () => setContactMounted(false),
      });
    }
  }, [mobileContactOpen, contactMounted]);

  const goTab = (id: ActiveTab) => {
    setMobileSettingsOpen(false);
    setMobileContactOpen(false);
    if (id === activeTab) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab(id);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  // Mount immediately when opening, unmount only after smooth exit animation finishes
  useEffect(() => {
    if (mobileSettingsOpen) {
      setMenuMounted(true);
    }
  }, [mobileSettingsOpen]);

  useEffect(() => {
    if (!menuMounted) return;
    const card = menuCardRef.current;
    if (!card) return;
    const rows = card.querySelectorAll<HTMLElement>('[data-menu-row]');

    if (mobileSettingsOpen) {
      gsap.killTweensOf([card, ...rows]);
      gsap.fromTo(
        card,
        { opacity: 0, y: -12, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'expo.out' }
      );
      if (rows.length) {
        gsap.fromTo(
          rows,
          { opacity: 0, x: 10 },
          { opacity: 1, x: 0, duration: 0.32, stagger: 0.045, delay: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    } else {
      gsap.killTweensOf([card, ...rows]);
      gsap.to(card, {
        opacity: 0,
        y: -10,
        scale: 0.94,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => setMenuMounted(false),
      });
    }
  }, [mobileSettingsOpen, menuMounted]);

  useEffect(() => {
    if (!mobileSettingsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setMobileSettingsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSettingsOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileSettingsOpen]);

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'About', label: t.app.about, icon: <User className="w-[17px] h-[17px]" strokeWidth={2} /> },
    { id: 'Resume', label: t.app.resume, icon: <FileText className="w-[17px] h-[17px]" strokeWidth={2} /> },
    { id: 'Portfolio', label: t.app.portfolio, icon: <Briefcase className="w-[17px] h-[17px]" strokeWidth={2} /> },
  ];

  const toolItems = [
    {
      id: 'CLI',
      label: t.app.cli,
      title: 'Developer Console (` or Ctrl+K)',
      icon: <Terminal className="w-[16px] h-[16px]" strokeWidth={2} />,
      onClick: () => setIsTerminalOpen((p) => !p),
    },
    {
      id: 'AI',
      label: t.app.ai,
      title: 'Portfolio AI Assistant',
      icon: <Bot className="w-[16px] h-[16px]" strokeWidth={2} />,
      onClick: () => setIsAIAgentOpen((p) => !p),
    },
  ];

  const activeNavLabel = navItems.find((n) => n.id === activeTab)?.label ?? activeTab;

  // Dock uses global preset with dedicated blurAmount = 0.2
  // Brighten Light Mode dock (avoid dark-mode brightness=-0.22 turning it muddy grey!)
  const dockBlurPx = Math.round(DOCK_BLUR_AMOUNT * 28); // ~6px crisp glass blur
  const dockSatPct = Math.round((1 + glassCfg.saturation) * 100);
  const dockBright =
    theme === 'light' ? 1.06 : Math.max(0.5, Math.min(1.4, 1 + glassCfg.brightness));
  const dockBlurStyle: React.CSSProperties = {
    backdropFilter: `blur(${dockBlurPx}px) saturate(${dockSatPct}%) brightness(${dockBright.toFixed(2)})`,
    WebkitBackdropFilter: `blur(${dockBlurPx}px) saturate(${dockSatPct}%) brightness(${dockBright.toFixed(2)})`,
    borderColor:
      theme === 'light'
        ? `rgba(255, 255, 255, ${Math.min(1, 0.72 + glassCfg.edgeHighlight).toFixed(2)})`
        : `rgba(255, 255, 255, ${Math.max(0.07, glassCfg.edgeHighlight * 2).toFixed(2)})`,
  };

  return (
    <>
      {/* =================================================================
          Desktop (>= 768px): Dynamic Smoked Frost LiquidGlass Floating Dock
          Active/Hovered pills expand smoothly with SVG stroke-draw + label slide
          ================================================================= */}
      <header className="hidden md:flex fixed top-4 left-0 right-0 z-50 justify-center px-6 lg:px-8 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="lg-dock pointer-events-auto flex items-center justify-between gap-4 rounded-full pl-6 pr-3.5 py-2 w-full max-w-[1216px]"
          style={dockBlurStyle}
        >
          {/* Left Zone: Wordmark */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => goTab('About')}
              className="btn-tactile pr-2 py-1 rounded-full cursor-pointer"
            >
              <span className="font-display italic font-black text-[21px] tracking-[0.02em] leading-none whitespace-nowrap">
                CTRLALT<span className="accent-text">NATE</span>
                <span className="accent-text animate-underscore-blink" aria-hidden="true">_</span>
              </span>
            </button>
          </div>

          {/* Center Zone: Primary Nav — Icon-only on idle & hover; expands full label ONLY when active */}
          <div className="flex items-center gap-1.5 px-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const isHovered = hoveredNav === item.id;
              const svgKey = `${item.id}-${isActive ? 'act' : 'idl'}-${isHovered ? 'hov' : 'off'}`;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTab(item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onMouseLeave={() => setHoveredNav((prev) => (prev === item.id ? null : prev))}
                  title={item.label}
                  aria-label={item.label}
                  className="inline-flex items-center justify-center rounded-full cursor-pointer whitespace-nowrap h-9 border"
                  style={{
                    paddingLeft: isActive ? '14px' : '10px',
                    paddingRight: isActive ? '16px' : '10px',
                    backgroundColor: isActive
                      ? 'var(--accent)'
                      : isHovered
                      ? 'var(--accent-soft)'
                      : 'transparent',
                    color: isActive
                      ? 'var(--accent-ink)'
                      : isHovered
                      ? 'var(--accent)'
                      : 'var(--ink-secondary)',
                    borderColor: isActive
                      ? 'var(--accent)'
                      : isHovered
                      ? 'var(--accent-border)'
                      : 'transparent',
                    boxShadow: isActive
                      ? '0 0 24px rgba(var(--accent-rgb), 0.34), inset 0 1px 0 rgba(255,255,255,0.38)'
                      : isHovered
                      ? '0 4px 16px rgba(var(--accent-rgb), 0.14)'
                      : 'none',
                    transform: isHovered && !isActive ? 'translateY(-1.5px) scale(1.06)' : 'scale(1)',
                    transition:
                      'padding 0.64s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.42s ease, color 0.36s ease, border-color 0.4s ease, box-shadow 0.46s ease, transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <SvgStrokeSwap iconKey={svgKey} duration={0.6} className="shrink-0">
                    {item.icon}
                  </SvgStrokeSwap>
                  <span
                    className="overflow-hidden whitespace-nowrap text-[13.5px] font-semibold tracking-tight leading-none"
                    style={{
                      maxWidth: isActive ? '124px' : '0px',
                      opacity: isActive ? 1 : 0,
                      marginLeft: isActive ? '8px' : '0px',
                      transform: isActive ? 'translateX(0px)' : 'translateX(-8px)',
                      transition:
                        'max-width 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease 0.08s, margin-left 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Zone: Tools (CLI & AI) | Theme Switch | Language */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 px-0.5">
            {toolItems.map((tool) => {
              const isHovered = hoveredNav === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={tool.onClick}
                  onMouseEnter={() => setHoveredNav(tool.id)}
                  onMouseLeave={() => setHoveredNav((prev) => (prev === tool.id ? null : prev))}
                  title={tool.title}
                  aria-label={tool.title}
                  className="inline-flex items-center justify-center rounded-full cursor-pointer whitespace-nowrap w-9 h-9 border"
                  style={{
                    backgroundColor: isHovered ? 'var(--accent-soft)' : 'transparent',
                    color: isHovered ? 'var(--accent)' : 'var(--ink-secondary)',
                    borderColor: isHovered ? 'var(--accent-border)' : 'transparent',
                    boxShadow: isHovered ? '0 4px 14px rgba(var(--accent-rgb), 0.14)' : 'none',
                    transform: isHovered ? 'translateY(-1.5px) scale(1.06)' : 'scale(1)',
                    transition:
                      'background-color 0.38s ease, color 0.32s ease, border-color 0.36s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <SvgStrokeSwap iconKey={`${tool.id}-${isHovered ? 'hov' : 'off'}`} duration={0.56} className="shrink-0">
                    {tool.icon}
                  </SvgStrokeSwap>
                </button>
              );
            })}
          </div>

          <span className="h-5 w-px opacity-75" style={{ backgroundColor: 'var(--border-strong)' }} />

          {/* Desktop Theme Pill Toggle Switch (Dark <-> Light) + Language */}
          <div className="flex items-center gap-2 pl-0.5">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'light'}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={toggleTheme}
              className="relative flex items-center w-[60px] h-[30px] rounded-full p-[3px] border cursor-pointer transition-colors duration-300"
              style={{
                backgroundColor:
                  theme === 'light'
                    ? 'rgba(15, 184, 45, 0.14)'
                    : 'rgba(255, 255, 255, 0.08)',
                borderColor:
                  theme === 'light'
                    ? 'rgba(15, 184, 45, 0.34)'
                    : 'rgba(255, 255, 255, 0.16)',
              }}
            >
              {/* Faint background track icons */}
              <span className="w-6 h-6 flex items-center justify-center opacity-40 pointer-events-none" style={{ color: 'var(--ink)' }}>
                <Moon className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
              <span className="w-6 h-6 flex items-center justify-center opacity-40 pointer-events-none" style={{ color: 'var(--ink)' }}>
                <Sun className="w-3.5 h-3.5" strokeWidth={2} />
              </span>

              {/* Sliding glowing thumb */}
              <span
                className="absolute top-[2px] left-[2px] w-[24px] h-[24px] rounded-full flex items-center justify-center shadow-md"
                style={{
                  transform: theme === 'light' ? 'translateX(30px)' : 'translateX(0px)',
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                  boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.45)',
                  transition: 'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <SvgStrokeSwap iconKey={`switch-${theme}`} duration={0.58}>
                  {theme === 'light' ? (
                    <Sun className="w-3.5 h-3.5" strokeWidth={2.3} />
                  ) : (
                    <Moon className="w-3.5 h-3.5" strokeWidth={2.3} />
                  )}
                </SvgStrokeSwap>
              </span>
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="btn-tactile flex items-center gap-1.5 px-2.5 h-8 rounded-full font-mono-tech text-[11px] font-semibold uppercase cursor-pointer hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.9} />
              <span>{language}</span>
            </button>
          </div>
          </div>
        </nav>
      </header>

      {/* =================================================================
          Mobile (< 768px): Single Floating Rounded-Full TOP Dock
          Left: CTRLALTNATE_ (taps to About) | Right: Resume, Portfolio, Morphing Hamburger
          CLI, AI, Theme & Language live inside the frosted LiquidGlass menu!
          ================================================================= */}
      <div
        ref={popoverRef}
        className="md:hidden fixed left-0 right-0 top-0 z-50 px-3 pointer-events-none"
        style={{ paddingTop: 'calc(10px + env(safe-area-inset-top, 0px))' }}
      >
        <nav
          aria-label="Mobile navigation"
          className="lg-dock pointer-events-auto flex items-center justify-between gap-2 rounded-full px-4 py-1.5 w-full"
          style={dockBlurStyle}
        >
          {/* Left: CTRLALTNATE_ wordmark (tapping goes Home / About) */}
          <button
            type="button"
            aria-label="Home (About)"
            onClick={() => goTab('About')}
            className="btn-tactile cursor-pointer shrink-0 py-1"
          >
            <span className="font-display italic font-black text-[19px] tracking-[0.02em] leading-none whitespace-nowrap">
              CTRLALT<span className="accent-text">NATE</span>
              <span className="accent-text animate-underscore-blink" aria-hidden="true">_</span>
            </span>
          </button>

          {/* Right: Resume + Portfolio + Contact + SVG Morphing Hamburger/X */}
          <div className="flex items-center gap-0.5 shrink-0">
            {navItems
              .filter((item) => item.id !== 'About')
              .map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.label}
                    onClick={() => goTab(item.id)}
                    className="inline-flex items-center justify-center rounded-full h-9 cursor-pointer whitespace-nowrap"
                    style={{
                      paddingLeft: isActive ? '12px' : '9px',
                      paddingRight: isActive ? '13px' : '9px',
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      boxShadow: isActive ? '0 0 16px rgba(var(--accent-rgb), 0.34)' : 'none',
                      transition:
                        'padding 0.52s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.36s ease, color 0.3s ease, box-shadow 0.4s ease',
                    }}
                  >
                    <SvgStrokeSwap iconKey={`mob-${item.id}-${isActive ? 'act' : 'off'}`} duration={0.45} className="shrink-0">
                      {item.icon}
                    </SvgStrokeSwap>
                    <span
                      className="overflow-hidden whitespace-nowrap text-[12px] font-bold leading-none"
                      style={{
                        maxWidth: isActive ? '96px' : '0px',
                        opacity: isActive ? 1 : 0,
                        marginLeft: isActive ? '6px' : '0px',
                        transform: isActive ? 'translateX(0px)' : 'translateX(-6px)',
                        transition:
                          'max-width 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease 0.06s, margin-left 0.44s cubic-bezier(0.22, 1, 0.36, 1), transform 0.44s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}

            {/* Mobile-only Contact Card Button (opens frosted contact card sheet) */}
            <button
              type="button"
              aria-label="Contact info"
              aria-expanded={mobileContactOpen}
              onClick={() => {
                setMobileSettingsOpen(false);
                setMobileContactOpen((p) => !p);
              }}
              className="btn-tactile flex items-center justify-center rounded-full w-9 h-9 cursor-pointer transition-colors"
              style={{
                backgroundColor: mobileContactOpen ? 'var(--accent-soft)' : 'transparent',
                color: mobileContactOpen ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <Mail className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>

            {/* True SVG Morphing Hamburger <-> X Button */}
            <button
              type="button"
              aria-label={mobileSettingsOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileSettingsOpen}
              onClick={() => {
                setMobileContactOpen(false);
                setMobileSettingsOpen((p) => !p);
              }}
              className="btn-tactile flex items-center justify-center rounded-full w-10 h-9 cursor-pointer transition-colors"
              style={{
                backgroundColor: mobileSettingsOpen ? 'var(--accent-soft)' : 'transparent',
                color: mobileSettingsOpen ? 'var(--accent)' : 'var(--ink)',
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line
                  x1="4"
                  y1="7"
                  x2="20"
                  y2="7"
                  style={{
                    transformOrigin: '12px 12px',
                    transform: mobileSettingsOpen ? 'translateY(5px) rotate(45deg)' : 'none',
                    transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                <line
                  x1="4"
                  y1="12"
                  x2="20"
                  y2="12"
                  style={{
                    transformOrigin: '12px 12px',
                    opacity: mobileSettingsOpen ? 0 : 1,
                    transform: mobileSettingsOpen ? 'scaleX(0.2)' : 'scaleX(1)',
                    transition: 'opacity 0.22s ease, transform 0.28s ease',
                  }}
                />
                <line
                  x1="4"
                  y1="17"
                  x2="20"
                  y2="17"
                  style={{
                    transformOrigin: '12px 12px',
                    transform: mobileSettingsOpen ? 'translateY(-5px) rotate(-45deg)' : 'none',
                    transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </svg>
            </button>
          </div>
        </nav>

        {/* True Frosted LiquidGlass Hamburger Menu Dropdown */}
        {menuMounted && (
          <div
            ref={menuCardRef}
            data-popover-card
            role="dialog"
            aria-label="Mobile menu"
            className="pointer-events-auto mt-2.5 ml-auto w-60 rounded-[24px] p-3 flex flex-col gap-1.5 border"
            style={{
              background:
                theme === 'light'
                  ? 'linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(242,246,243,0.68) 100%)'
                  : 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(12,16,13,0.52) 55%, rgba(6,9,7,0.64) 100%)',
              backdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 110%))',
              WebkitBackdropFilter: 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 110%))',
              borderColor:
                theme === 'light' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.22)',
              boxShadow:
                theme === 'light'
                  ? '0 14px 42px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.98)'
                  : '0 20px 52px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.26)',
              willChange: 'transform, opacity',
            }}
          >
            {/* Quick Tools: CLI & AI */}
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] px-2 pt-0.5 pb-1" style={{ color: 'var(--ink-muted)' }}>
              Tools
            </div>
            <button
              data-menu-row
              type="button"
              onClick={() => {
                setMobileSettingsOpen(false);
                setIsTerminalOpen((p) => !p);
              }}
              className="btn-tactile flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              style={{ backgroundColor: 'rgba(var(--accent-rgb), 0.08)', color: 'var(--ink)' }}
            >
              <Terminal className="w-4 h-4 accent-text shrink-0" />
              <span>CLI Console</span>
            </button>
            <button
              data-menu-row
              type="button"
              onClick={() => {
                setMobileSettingsOpen(false);
                setIsAIAgentOpen((p) => !p);
              }}
              className="btn-tactile flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              style={{ backgroundColor: 'rgba(var(--accent-rgb), 0.08)', color: 'var(--ink)' }}
            >
              <Bot className="w-4 h-4 accent-text shrink-0" />
              <span>AI Assistant</span>
            </button>

            <div className="h-px my-1" style={{ backgroundColor: 'var(--border)' }} />

            {/* Preferences */}
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] px-2 pb-1" style={{ color: 'var(--ink-muted)' }}>
              Preferences
            </div>
            {/* Theme Pill Toggle Switch */}
            <button
              data-menu-row
              type="button"
              role="switch"
              aria-checked={theme === 'light'}
              onClick={toggleTheme}
              className="btn-tactile flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium cursor-pointer"
              style={{ backgroundColor: theme === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)' }}
            >
              <span className="flex items-center gap-2.5">
                <SvgStrokeSwap iconKey={`mob-theme-${theme}`}>
                  {theme === 'dark' ? (
                    <Moon className="w-4 h-4 accent-text" />
                  ) : (
                    <Sun className="w-4 h-4 accent-text" />
                  )}
                </SvgStrokeSwap>
                <span>{theme === 'dark' ? t.app.themeDark : t.app.themeLight}</span>
              </span>
              <span
                className="relative flex items-center w-[48px] h-[24px] rounded-full p-[2px] border shrink-0 transition-colors duration-300"
                style={{
                  backgroundColor: theme === 'light' ? 'rgba(15,184,45,0.14)' : 'rgba(255,255,255,0.08)',
                  borderColor: theme === 'light' ? 'rgba(15,184,45,0.34)' : 'rgba(255,255,255,0.16)',
                }}
              >
                <span
                  className="w-[18px] h-[18px] rounded-full flex items-center justify-center shadow-sm"
                  style={{
                    transform: theme === 'light' ? 'translateX(24px)' : 'translateX(0px)',
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                    transition: 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {theme === 'light' ? <Sun className="w-2.5 h-2.5" strokeWidth={2.5} /> : <Moon className="w-2.5 h-2.5" strokeWidth={2.5} />}
                </span>
              </span>
            </button>

            {/* Flag Emoji Language Toggle Switch (🇬🇧 <-> 🇩🇪) — closes menu & replays load */}
            <button
              data-menu-row
              type="button"
              role="switch"
              aria-checked={language === 'de'}
              onClick={() => {
                toggleLanguage();
                window.setTimeout(() => setMobileSettingsOpen(false), 160);
              }}
              className="btn-tactile flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium cursor-pointer"
              style={{ backgroundColor: theme === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)' }}
            >
              <span className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 accent-text" />
                <span>{language === 'de' ? 'Sprache' : 'Language'}</span>
              </span>
              <span
                className="relative flex items-center w-[48px] h-[24px] rounded-full p-[2px] border shrink-0 transition-colors duration-300"
                style={{
                  backgroundColor: theme === 'light' ? 'rgba(15,184,45,0.14)' : 'rgba(255,255,255,0.08)',
                  borderColor: theme === 'light' ? 'rgba(15,184,45,0.34)' : 'rgba(255,255,255,0.16)',
                }}
              >
                <span
                  className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[12px] leading-none shadow-sm"
                  style={{
                    transform: language === 'de' ? 'translateX(24px)' : 'translateX(0px)',
                    backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(255,255,255,0.16)',
                    transition: 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  aria-hidden="true"
                >
                  {language === 'de' ? '🇩🇪' : '🇬🇧'}
                </span>
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile-only Frosted LiquidGlass Contact Card Sheet */}
      {contactMounted && (
        <div
          className="md:hidden fixed inset-0 z-[55] flex items-start justify-center px-3"
          style={{ paddingTop: 'calc(66px + env(safe-area-inset-top, 0px))' }}
        >
          {/* Sibling darkened + blurred backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setMobileContactOpen(false)}
            className="fixed inset-0 -z-10"
            style={{
              backgroundColor: theme === 'light' ? 'rgba(8,13,10,0.48)' : 'rgba(2,4,3,0.72)',
              backdropFilter: 'blur(14px) saturate(88%)',
              WebkitBackdropFilter: 'blur(14px) saturate(88%)',
            }}
          />

          <div
            ref={contactCardRef}
            role="dialog"
            aria-label="Contact Card"
            className="lg-dock w-full max-w-[380px] rounded-[28px] overflow-hidden p-5 space-y-4 shadow-2xl"
            style={dockBlurStyle}
          >
            {/* Header: Avatar + Name + Circular Close X */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-14 h-14 rounded-2xl overflow-hidden border shrink-0 flex items-end justify-center"
                  style={{
                    borderColor: 'var(--accent-border)',
                    background:
                      theme === 'light'
                        ? 'radial-gradient(circle at 50% 35%, rgba(18,194,68,0.22), #eaf0eb)'
                        : 'radial-gradient(circle at 50% 35%, rgba(34,240,90,0.2), #0c140e)',
                  }}
                >
                  <img
                    src="/assets/images/profile-cutout.png"
                    alt={data.personalInfo.name}
                    className="w-full h-full object-contain object-top scale-[1.15]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display italic font-black uppercase text-[22px] leading-[0.95] tracking-tight">
                    <span className="accent-text">Nate</span>{' '}
                    <span style={{ color: 'var(--ink)' }}>Ekkaluck</span>
                  </div>
                  <div className="text-[11.5px] font-medium truncate mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    {data.personalInfo.title}
                  </div>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close contact card"
                onClick={() => setMobileContactOpen(false)}
                className="btn-close-x w-9 h-9"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Contact Links */}
            <div className="space-y-2 pt-3 border-t text-[12.5px]" style={{ borderColor: 'var(--border)' }}>
              <a
                href={`mailto:${data.personalInfo.email}`}
                className="btn-tactile flex items-center gap-2.5 px-3 py-2.5 rounded-xl border"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.05)',
                  color: 'var(--ink)',
                }}
              >
                <Mail className="w-4 h-4 accent-text shrink-0" />
                <span className="font-mono-tech break-all">{data.personalInfo.email}</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+66925388313"
                  className="btn-tactile flex items-center gap-2 px-3 py-2.5 rounded-xl border"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.05)',
                    color: 'var(--ink)',
                  }}
                >
                  <Phone className="w-3.5 h-3.5 accent-text shrink-0" />
                  <span className="font-mono-tech text-[11px]">{data.personalInfo.phone}</span>
                </a>
                <div
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.03)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Calendar className="w-3.5 h-3.5 accent-text shrink-0" />
                  <span className="font-mono-tech text-[11px]">{data.personalInfo.birthday}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-1 pt-1" style={{ color: 'var(--ink-muted)' }}>
                <span
                  className="w-2 h-2 rounded-full animate-pulse-node shrink-0"
                  style={{ backgroundColor: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }}
                />
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {data.personalInfo.location}
                </span>
              </div>
            </div>

            {/* Socials + Quick Inquiry CTA */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-1.5">
                {[
                  { href: data.personalInfo.socials.github, icon: <Github className="w-4 h-4" />, label: 'GitHub' },
                  { href: data.personalInfo.socials.linkedin, icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                  { href: data.personalInfo.socials.facebook, icon: <Facebook className="w-4 h-4" />, label: 'Facebook' },
                  { href: data.personalInfo.socials.instagram, icon: <Instagram className="w-4 h-4" />, label: 'Instagram' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="btn-tactile w-9 h-9 rounded-full border inline-flex items-center justify-center"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-secondary)',
                      backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.05)',
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileContactOpen(false);
                  setIsHireOpen(true);
                }}
                className="btn-tactile btn-accent inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-bold cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.about.contactMe}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
