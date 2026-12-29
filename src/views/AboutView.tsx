import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Camera,
  Clock,
  Cpu,
  Facebook,
  Github,
  Globe,
  HeartPulse,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Radio,
  Send,
  Terminal,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useInViewport } from '../hooks/useInViewport';
import type { ActiveTab } from '../types/portfolio';
import { LiquidGlassShowcase } from '../components/LiquidGlassShowcase';
import { PhotographyShowcase } from '../components/PhotographyShowcase';
import { PROJECT_TECH_STACK } from '../data/projectTechStack';
import {
  HeroRoleStage,
  HighlightUnderline,
  OdometerNumber,
  StickySectionHeader,
  SvgStrokeSwap,
} from '../components/MotionPrimitives';
import {
  BareServiceIcon,
  ITSystemsTrendGraph,
  IoTSignalGraph,
  ProgrammingBarGraph,
  ToolsRadialGraph,
} from '../components/CapabilityVisuals';

const SERVICE_TAGS: Record<string, string[]> = {
  iot: ['Raspberry Pi', 'ESP32', 'ADS1293', 'KiCad PCB', 'MPU-6050'],
  programming: ['Python', 'C/C++', 'React', 'Swift', 'Kotlin'],
  'it-systems': ['RFID RC522', 'MikroTik', 'Access Control', 'Print Ops'],
  'software-tools': ['VS Code', 'KiCad', 'Photoshop', 'Final Cut Pro'],
};

/* ==========================================================================
   AnimatedNateBadge — Synchronized 0.7s Slot Machine nickname animation
   Uses narrow/condensed Google Fonts (Barlow Condensed, Bebas Neue, Oswald,
   Instrument Serif) so width stays compact & Ekkaluck never gets pushed!
   ========================================================================== */
const NATE_TYPO_COMBOS: Array<{ fontFamily: string; fontWeight: number; fontStyle: 'normal' | 'italic'; letterSpacing?: string; scale?: string }> = [
  { fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontStyle: 'italic' },
  { fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'italic', letterSpacing: '0.01em', scale: '1.08' },
  { fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontStyle: 'normal', letterSpacing: '0.03em', scale: '1.06' },
  { fontFamily: "'Oswald', sans-serif", fontWeight: 300, fontStyle: 'normal', letterSpacing: '0.02em', scale: '0.94' },
  { fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'normal', letterSpacing: '0.01em', scale: '1.08' },
  { fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontStyle: 'italic' },
  { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'normal', letterSpacing: '-0.01em', scale: '0.96' },
];

function AnimatedNateBadge({ theme }: { theme: string }) {
  const [step, setStep] = useState({ hl: 0, typo: 0 });
  const badgeRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const inView = useInViewport(badgeRef, '100px 0px', true);

  const isLight = theme === 'light';
  const hlStyles = isLight
    ? [
        { bg: '#12c244', color: '#060d07', tilt: '-0.8deg' },
        { bg: '#0b110c', color: '#22f05a', tilt: '0.6deg' },
        { bg: '#12c244', color: '#ffffff', tilt: '-0.5deg' },
      ]
    : [
        { bg: '#f5f7f5', color: '#095d22', tilt: '-0.8deg' },
        { bg: '#0e5f27', color: '#f5f7f5', tilt: '0.6deg' },
        { bg: '#f5f7f5', color: '#0b110c', tilt: '-0.4deg' },
      ];

  // Trigger Slot Machine vertical roll every 1.5s ONLY while visible on screen
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const el = textRef.current;
      if (el) {
        gsap.to(el, {
          yPercent: -110,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            setStep((prev) => {
              let nextHl = Math.floor(Math.random() * hlStyles.length);
              if (nextHl === prev.hl) nextHl = (prev.hl + 1) % hlStyles.length;
              let nextTypo = Math.floor(Math.random() * NATE_TYPO_COMBOS.length);
              if (nextTypo === prev.typo) nextTypo = (prev.typo + 1) % NATE_TYPO_COMBOS.length;
              return { hl: nextHl, typo: nextTypo };
            });
            gsap.fromTo(
              el,
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.28, ease: 'expo.out' }
            );
          },
        });
      }
    }, 1500);
    return () => window.clearInterval(timer);
  }, [hlStyles.length, inView]);

  const activeHl = hlStyles[step.hl % hlStyles.length];
  const activeTypo = NATE_TYPO_COMBOS[step.typo % NATE_TYPO_COMBOS.length];

  return (
    <span
      ref={badgeRef}
      className="relative isolate inline-flex items-center justify-center w-[112px] sm:w-[132px] lg:w-[140px] h-[46px] sm:h-[54px] lg:h-[56px] overflow-hidden text-[38px] sm:text-[46px] lg:text-[48px] leading-none uppercase shrink-0"
      style={{
        color: activeHl.color,
        textDecoration: 'none',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none transition-colors duration-200"
        style={{
          backgroundColor: activeHl.bg,
          transform: `rotate(${activeHl.tilt})`,
        }}
      />
      <span
        ref={textRef}
        className="relative z-10 inline-block will-change-transform whitespace-nowrap"
        style={{
          fontFamily: activeTypo.fontFamily,
          fontWeight: activeTypo.fontWeight,
          fontStyle: activeTypo.fontStyle,
          letterSpacing: activeTypo.letterSpacing ?? '-0.01em',
          transform: activeTypo.scale ? `scale(${activeTypo.scale})` : undefined,
        }}
      >
        Nate
      </span>
    </span>
  );
}

export function AboutView() {
  const {
    data,
    t,
    language,
    theme,
    setActiveTab,
    setIsHireOpen,
    setIsTerminalOpen,
    setSelectedProject,
  } = useApp();

  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Smooth GSAP staggered hero entrance
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { opacity: 0, y: 24, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const CAPABILITY_NOTES: Record<string, { en: string; de: string }> = {
    iot: {
      en: 'Integrating sensors and electronic components, designing custom PCB circuits, programming microcontrollers and dev boards, and building reliable embedded IoT systems.',
      de: 'Integration von Sensoren und Elektronikbauteilen, Entwurf eigener Leiterplatten (PCB), Programmierung von Mikrocontrollern und Dev-Boards sowie zuverlässige Embedded-IoT-Systeme.',
    },
    programming: {
      en: 'End-to-end engineering across Python DSP/AI models, C/C++ embedded drivers, React/TypeScript web apps, and native Swift/Kotlin mobile clients.',
      de: 'Durchgängige Entwicklung von Python-KI-/DSP-Modellen, C/C++-Embedded-Treibern, React/TypeScript-Webapps sowie Swift-/Kotlin-Mobilapps.',
    },
    'it-systems': {
      en: 'Proven infrastructure reliability: RFID access control, secure print automation, MikroTik networking, and exhibition/event AV systems.',
      de: 'Bewährte Infrastruktur-Zuverlässigkeit: RFID-Zugangskontrolle, sichere Drucksysteme, MikroTik-Netzwerke und Multimedia-Eventtechnik.',
    },
    'software-tools': {
      en: 'Production-grade workflow across VS Code, KiCad schematic/PCB CAD, Adobe Photoshop & Lightroom retouching, and Final Cut Pro post-production.',
      de: 'Professioneller Workflow mit VS Code, KiCad-PCB-CAD, Adobe Photoshop & Lightroom sowie Final Cut Pro für Demos und Präsentationen.',
    },
  };

  return (
    <div className="space-y-10 sm:space-y-14 md:space-y-20">
      {/* =================================================================
          HERO — Full-bleed 100vw flat geometric backdrop + floating real WebGL LiquidGlass droplet
          ================================================================= */}
      <section ref={heroRef} className="-mt-[72px] md:-mt-[108px]">
        <LiquidGlassShowcase
          cornerRadius={32}
          zRadius={38}
          className="sm:pt-[96px] md:pt-[116px] sm:pb-14"
          glassClassName="px-5 pt-6 pb-8 sm:p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            {/* Left: Synchronized floating Emoji above + fluid headline fitting 320px–1440px (below portrait & centered on mobile) */}
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center items-center text-center lg:items-start lg:text-left space-y-5 sm:space-y-6 min-w-0">
              <div data-hero-stagger className="w-full min-w-0">
                <HeroRoleStage
                  topLine={language === 'de' ? 'Software Ingenieur' : 'Software Engineer'}
                  roles={
                    language === 'de'
                      ? [
                          { label: 'IoT-Entwickler', emoji: '⚡' },
                          { label: 'Embedded-Ingenieur', emoji: '🤖' },
                          { label: 'Fotograf', emoji: '📸' },
                          { label: 'Full-Stack-Builder', emoji: '💻' },
                          { label: 'Elektroniker', emoji: '🛠️' },
                        ]
                      : [
                          { label: 'IoT Developer', emoji: '⚡' },
                          { label: 'Embedded Engineer', emoji: '🤖' },
                          { label: 'Photographer', emoji: '📸' },
                          { label: 'Full-Stack Builder', emoji: '💻' },
                          { label: 'Electronics Maker', emoji: '🛠️' },
                        ]
                  }
                  intervalMs={2800}
                />
              </div>

              {/* Bold, expressive, color-highlighted bilingual bio statement */}
              <div data-hero-stagger className="space-y-4 w-full flex flex-col items-center lg:items-start">
                <div
                  className="space-y-1.5 text-[15.5px] sm:text-[19px] lg:text-[21px] leading-[1.54] max-w-[50ch] mx-auto lg:mx-0"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {language === 'de' ? (
                    <>
                      <p className="m-0">
                        Tagsüber{' '}
                        <span className="font-bold" style={{ color: 'var(--ink)' }}>
                          Full-Stack- &amp; Embedded-Entwickler
                        </span>
                        ,
                      </p>
                      <p className="m-0">
                        aus Leidenschaft{' '}
                        <span className="font-bold accent-text">
                          Street- &amp; Porträtfotograf
                        </span>
                        .
                      </p>
                      <p className="m-0 pt-0.5">
                        Gewinner{' '}
                        <HighlightUnderline delay={0.45} variant="primary" className="font-bold">
                          nationaler &amp; internationaler Preise
                        </HighlightUnderline>
                        .
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="m-0">
                        <span className="font-bold" style={{ color: 'var(--ink)' }}>
                          Full-Stack &amp; Embedded Developer
                        </span>{' '}
                        by day,
                      </p>
                      <p className="m-0">
                        <span className="font-bold accent-text">
                          Street &amp; Portrait Photographer
                        </span>{' '}
                        by passion.
                      </p>
                      <p className="m-0 pt-0.5">
                        Winner of{' '}
                        <HighlightUnderline delay={0.45} variant="primary" className="font-bold">
                          national &amp; international awards
                        </HighlightUnderline>
                        .
                      </p>
                    </>
                  )}
                </div>

                {/* Editorial quote — NO left green bar; calm secondary hierarchy */}
                <p
                  className="m-0 pt-1 text-[14px] sm:text-[17px] font-light leading-[1.64] max-w-[50ch] mx-auto lg:mx-0"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {language === 'de' ? (
                    <>
                      <span className="font-display text-[1.45em] font-black leading-none align-[-0.18em] mr-1 accent-text opacity-75">
                        „
                      </span>
                      Ich suche nach einer Position, in der ich mein{' '}
                      <span className="font-bold italic" style={{ color: 'var(--ink)' }}>
                        technisches Wissen
                      </span>{' '}
                      und mein Talent zur{' '}
                      <HighlightUnderline delay={0.7} variant="contrast" className="font-bold italic">
                        Problemlösung
                      </HighlightUnderline>{' '}
                      einbringen kann.
                      <span className="font-display text-[1.45em] font-black leading-none align-[-0.18em] ml-0.5 accent-text opacity-75">
                        “
                      </span>{' '}
                      <span className="inline-block text-[1.08em] align-[-0.06em]" aria-hidden="true">
                        ✨
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="font-display text-[1.45em] font-black leading-none align-[-0.18em] mr-1 accent-text opacity-75">
                        “
                      </span>
                      I am looking for a position to contribute my{' '}
                      <span className="font-bold italic" style={{ color: 'var(--ink)' }}>
                        technical knowledge
                      </span>{' '}
                      and my talent for{' '}
                      <HighlightUnderline delay={0.7} variant="contrast" className="font-bold italic">
                        solving problems
                      </HighlightUnderline>
                      .
                      <span className="font-display text-[1.45em] font-black leading-none align-[-0.18em] ml-0.5 accent-text opacity-75">
                        ”
                      </span>{' '}
                      <span className="inline-block text-[1.08em] align-[-0.06em]" aria-hidden="true">
                        ✨
                      </span>
                    </>
                  )}
                </p>

                <div
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 font-mono-tech text-[14px] sm:text-[15px] font-semibold pt-1"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[22px] leading-none" aria-hidden="true">🏳️‍🌈</span>
                    <span className="relative">
                      <span>Proudly LGBTQ+</span>
                      <span
                        aria-hidden="true"
                        className="block h-[2.5px] w-full rounded-full mt-0.5 opacity-90"
                        style={{
                          background: 'linear-gradient(90deg, #ff4d4f, #fa8c16, #fadb14, #52c41a, #1890ff, #722ed1)',
                        }}
                      />
                    </span>
                  </span>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="inline-flex items-center gap-3">
                    {[
                      { flag: '🇹🇭', code: 'TH', label: 'Thai' },
                      { flag: '🇬🇧', code: 'EN', label: 'English' },
                      { flag: '🇩🇪', code: 'DE', label: 'German' },
                    ].map((langItem) => (
                      <span
                        key={langItem.code}
                        title={langItem.label}
                        aria-label={langItem.label}
                        className="group relative inline-flex h-[30px] w-[36px] overflow-hidden cursor-default select-none items-center justify-center"
                      >
                        <span className="flex flex-col items-center w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-[15px] group-hover:-translate-y-[15px]">
                          <span className="h-[30px] flex items-center justify-center text-[25px] leading-none">
                            {langItem.flag}
                          </span>
                          <span className="h-[30px] flex items-center justify-center font-mono-tech text-[13px] font-bold tracking-[0.06em] accent-text leading-none">
                            {langItem.code}
                          </span>
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <div data-hero-stagger className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab('Portfolio')}
                  className="btn-tactile btn-accent col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-[13.5px] sm:text-[14px] font-bold tracking-tight cursor-pointer"
                >
                  <span>{t.about.browsePortfolio}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.3} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="btn-tactile lg-surface inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-[14px] font-semibold cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 accent-text shrink-0" />
                  <span>{t.about.contactMe}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsTerminalOpen(true)}
                  className="btn-tactile lg-surface inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-full font-mono-tech text-[11px] sm:text-[11.5px] font-semibold cursor-pointer"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 accent-text shrink-0" />
                  <span>{t.about.openCli}</span>
                </button>
              </div>
            </div>

            {/* Right: Frameless Full-Height Cutout Portrait (compact & placed ON TOP on mobile!) */}
            <aside
              data-hero-stagger
              className="group/portrait order-1 lg:order-2 lg:col-span-5 relative rounded-[26px] sm:rounded-[32px] overflow-hidden lg:overflow-visible mt-0 min-h-[410px] sm:min-h-[490px] lg:min-h-[650px] flex flex-col justify-end"
            >
              {/* Nerdy geometric shapes & thin animated orbital fiber lines BEHIND the person */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 540"
                className="pointer-events-none select-none absolute inset-0 lg:inset-auto lg:left-[-32%] lg:right-[-10%] lg:top-[-8%] lg:bottom-0 w-full h-full lg:w-auto lg:h-auto z-0"
              >
                {/* Calm static thin dashed orbital ring behind head/shoulders */}
                <g className="origin-[200px_190px]" style={{ opacity: theme === 'light' ? 0.3 : 0.28 }}>
                  <circle
                    cx="200"
                    cy="190"
                    r="142"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="0.9"
                    strokeDasharray="4 8"
                  />
                  <circle cx="342" cy="190" r="3.5" fill="var(--accent)" />
                  <rect x="55" y="187" width="6" height="6" fill="none" stroke="var(--accent)" strokeWidth="1" transform="rotate(45 58 190)" />
                </g>

                {/* Counter-accent solid-thin circle + corner square */}
                <circle cx="200" cy="190" r="112" fill="none" stroke="var(--ink)" strokeWidth="0.7" opacity="0.14" />
                <rect x="46" y="64" width="38" height="38" rx="4" fill="none" stroke="var(--accent)" strokeWidth="0.9" opacity="0.28" transform="rotate(-12 65 83)" />
                <circle cx="338" cy="96" r="14" fill="none" stroke="var(--ink)" strokeWidth="0.8" opacity="0.18" />

                {/* Thin organic fiber curves sweeping behind silhouette */}
                <path
                  d="M -10 250 C 90 120, 290 60, 410 175"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.85"
                  opacity="0.26"
                />
                <path
                  d="M -10 130 C 110 290, 290 310, 410 110"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="0.7"
                  strokeDasharray="3 5"
                  opacity="0.16"
                />
                <path
                  d="M 25 320 C 120 190, 290 210, 385 75"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.75"
                  opacity="0.2"
                />
              </svg>

              {/* Full-height cutout portrait — fits 100% inside Hero height, fade applied ONLY to the person (zero black rectangle!) */}
              <div
                className="pointer-events-none select-none absolute inset-x-0 top-0 bottom-[106px] sm:bottom-[120px] lg:left-[-26%] lg:right-[-8%] lg:top-0 lg:bottom-0 flex items-start lg:items-end justify-center overflow-visible z-[1]"
                style={{
                  maskImage: 'linear-gradient(to bottom, #000 48%, rgba(0,0,0,0.38) 72%, rgba(0,0,0,0.06) 92%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 48%, rgba(0,0,0,0.38) 72%, rgba(0,0,0,0.06) 92%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/images/profile-cutout.png"
                  alt={data.personalInfo.name}
                  className="h-full w-full max-w-[96%] lg:max-w-full lg:w-auto lg:h-full object-contain object-top lg:object-bottom"
                />
              </div>

              {/* Tiny delicate floating nodes & hairline fiber accent subtly OVER edges (face stays 100% clear!) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 540"
                className="pointer-events-none select-none absolute inset-0 lg:inset-auto lg:left-[-22%] lg:right-[-6%] lg:top-0 lg:bottom-0 w-full h-full lg:w-auto lg:h-auto z-[5]"
              >
                <rect x="308" y="168" width="9" height="9" fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.65" transform="rotate(20 312.5 172.5)" />
                <circle cx="326" cy="252" r="3" fill="none" stroke="var(--ink)" strokeWidth="1.1" opacity="0.45" />
                <path d="M 74 114 L 84 114 M 79 109 L 79 119" stroke="var(--accent)" strokeWidth="1" opacity="0.55" />
                <path d="M 332 132 L 340 132 M 336 128 L 336 136" stroke="var(--ink)" strokeWidth="0.9" opacity="0.32" />
                <path
                  d="M 52 292 Q 190 250 356 208"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.65"
                  strokeDasharray="2 6"
                  opacity="0.32"
                />
              </svg>

              {/* Soft bottom fade kept ONLY on mobile; desktop uses direct image alpha-mask so ZERO box seam cuts the hoodie! */}
              <div
                aria-hidden="true"
                className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-[50%] z-10"
                style={{
                  maskImage: 'linear-gradient(to top, #000 56%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to top, #000 56%, transparent 100%)',
                  background:
                    theme === 'light'
                      ? 'linear-gradient(to top, rgba(244,246,244,0.98) 0%, rgba(244,246,244,0.86) 56%, rgba(244,246,244,0) 100%)'
                      : 'linear-gradient(to top, rgba(7,10,8,0.98) 0%, rgba(7,10,8,0.84) 56%, rgba(7,10,8,0) 100%)',
                }}
              />

              {/* Bottom Content: Nate -> Ekkaluck -> Doungmusik + Role + Info + Lampang + Dock Socials */}
              <div className="relative z-20 px-3 pb-3 pt-8 sm:p-5 lg:px-2 lg:pb-4 lg:pt-12 space-y-2.5 lg:space-y-3.5">
                <div>
                  <h2 className="font-display italic m-0 uppercase leading-[0.88] tracking-tight cursor-default">
                    <span className="flex flex-nowrap items-center gap-x-2 lg:gap-x-2.5">
                      <span className="inline-flex origin-left scale-[0.86] sm:scale-[0.94] lg:scale-100 -mr-3 sm:-mr-1 lg:mr-0">
                        <AnimatedNateBadge theme={theme} />
                      </span>
                      <span
                        className={`font-light italic text-[34px] sm:text-[44px] lg:text-[52px] leading-none whitespace-nowrap ${
                          theme === 'light' ? 'px-2 py-0.5' : ''
                        }`}
                        style={
                          theme === 'light'
                            ? {
                                backgroundColor: '#f5f7f5',
                                color: '#0b110c',
                                boxShadow: '0 4px 14px rgba(11, 17, 12, 0.14)',
                              }
                            : { color: 'var(--ink)' }
                        }
                      >
                        Ekkaluck
                      </span>
                    </span>
                    <span
                      className={`inline-block font-black italic text-[30px] sm:text-[40px] lg:text-[46px] leading-[0.94] mt-1 lg:mt-1.5 ${
                        theme === 'light' ? 'px-2.5 py-1' : 'block'
                      }`}
                      style={
                        theme === 'light'
                          ? {
                              backgroundColor: '#0b110c',
                              color: '#22f05a',
                              boxShadow: '0 6px 18px rgba(11, 17, 12, 0.2)',
                            }
                          : { color: 'var(--accent)' }
                      }
                    >
                      Doungmusik
                    </span>
                  </h2>
                  <p
                    className="text-[12.5px] sm:text-[14.5px] lg:text-[15.5px] font-semibold m-0 mt-1.5 lg:mt-2 tracking-wide"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {data.personalInfo.title}
                  </p>

                  {/* Mobile-only individual circular social buttons above the divider */}
                  <div className="flex lg:hidden items-center gap-2.5 pt-3">
                    {[
                      {
                        href: data.personalInfo.socials.github,
                        icon: <Github className="w-4 h-4" strokeWidth={2} />,
                        label: 'GitHub',
                        handle: '@ctrlaltnate-dev',
                      },
                      {
                        href: data.personalInfo.socials.linkedin,
                        icon: <Linkedin className="w-4 h-4" strokeWidth={2} />,
                        label: 'LinkedIn',
                        handle: 'ekkaluck-d',
                      },
                      {
                        href: data.personalInfo.socials.facebook,
                        icon: <Facebook className="w-4 h-4" strokeWidth={2} />,
                        label: 'Facebook',
                        handle: '@ctrlaltnate.dev',
                      },
                      {
                        href: data.personalInfo.socials.instagram,
                        icon: <Instagram className="w-4 h-4" strokeWidth={2} />,
                        label: 'Instagram',
                        handle: '@ctrlaltnate_',
                      },
                    ].map((s) => (
                      <a
                        key={`mob-${s.label}`}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        title={`${s.label} (${s.handle})`}
                        aria-label={`${s.label} ${s.handle}`}
                        className="btn-tactile w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: theme === 'light' ? 'rgba(255,255,255,0.72)' : 'rgba(11,17,12,0.58)',
                          color: 'var(--ink-secondary)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                        }}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-1.5 lg:gap-2 pt-2 lg:pt-3 border-t text-[11.5px] sm:text-[13px] lg:text-[14px]" style={{ borderColor: 'var(--border)' }}>
                  <a
                    href={`mailto:${data.personalInfo.email}`}
                    className="btn-tactile flex items-center gap-2.5 hover:text-[var(--accent)] min-w-0"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <Mail className="w-4 h-4 accent-text shrink-0" />
                    <span className="break-all sm:break-normal font-mono-tech">{data.personalInfo.email}</span>
                  </a>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                    <a
                      href="tel:+66925388313"
                      className="btn-tactile flex items-center gap-2.5 hover:text-[var(--accent)]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <Phone className="w-4 h-4 accent-text shrink-0" />
                      <span className="font-mono-tech">{data.personalInfo.phone}</span>
                    </a>
                    <div className="flex items-center gap-2.5" style={{ color: 'var(--ink-secondary)' }}>
                      <Calendar className="w-4 h-4 accent-text shrink-0" />
                      <span className="font-mono-tech">{data.personalInfo.birthday}</span>
                    </div>
                  </div>
                  {/* Location cleanly placed at bottom */}
                  <div className="flex items-center gap-2.5 pt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    <span
                      className="w-2.5 h-2.5 rounded-full animate-pulse-node shrink-0"
                      style={{ backgroundColor: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }}
                    />
                    <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                      {data.personalInfo.location}
                    </span>
                  </div>
                </div>

                {/* Dock-style floating pill social links (desktop only; mobile uses circular buttons above divider) */}
                <div
                  data-hero-socials
                  className="hidden lg:flex pt-2.5 border-t items-center justify-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div
                    className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full border max-w-full"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'rgba(var(--accent-rgb), 0.03)',
                    }}
                  >
                    {[
                      {
                        href: data.personalInfo.socials.github,
                        icon: <Github className="w-4 h-4" strokeWidth={2} />,
                        label: 'GitHub',
                        handle: '@ctrlaltnate-dev',
                      },
                      {
                        href: data.personalInfo.socials.linkedin,
                        icon: <Linkedin className="w-4 h-4" strokeWidth={2} />,
                        label: 'LinkedIn',
                        handle: 'ekkaluck-d',
                      },
                      {
                        href: data.personalInfo.socials.facebook,
                        icon: <Facebook className="w-4 h-4" strokeWidth={2} />,
                        label: 'Facebook',
                        handle: '@ctrlaltnate.dev',
                      },
                      {
                        href: data.personalInfo.socials.instagram,
                        icon: <Instagram className="w-4 h-4" strokeWidth={2} />,
                        label: 'Instagram',
                        handle: '@ctrlaltnate_',
                      },
                    ].map((s) => {
                      const isHov = hoveredSocial === s.label;
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          title={`${s.label} (${s.handle})`}
                          aria-label={`${s.label} ${s.handle}`}
                          onMouseEnter={() => setHoveredSocial(s.label)}
                          onMouseLeave={() => setHoveredSocial((p) => (p === s.label ? null : p))}
                          className="btn-tactile h-9 rounded-full border inline-flex items-center justify-center whitespace-nowrap"
                          style={{
                            paddingLeft: isHov ? '12px' : '9px',
                            paddingRight: isHov ? '13px' : '9px',
                            backgroundColor: isHov ? 'var(--accent-soft)' : 'transparent',
                            borderColor: isHov ? 'var(--accent-border)' : 'transparent',
                            color: isHov ? 'var(--accent)' : 'var(--ink-secondary)',
                            boxShadow: isHov ? '0 4px 16px rgba(var(--accent-rgb), 0.18)' : 'none',
                            transform: isHov ? 'translateY(-1.5px)' : 'none',
                            transition:
                              'padding 0.52s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.36s ease, border-color 0.34s ease, color 0.3s ease, box-shadow 0.38s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <SvgStrokeSwap iconKey={`${s.label}-${isHov ? 'hov' : 'off'}`} duration={0.5} className="shrink-0">
                            {s.icon}
                          </SvgStrokeSwap>
                          <span
                            className="overflow-hidden whitespace-nowrap font-mono-tech text-[11px] font-semibold leading-none"
                            style={{
                              maxWidth: isHov ? '110px' : '0px',
                              opacity: isHov ? 1 : 0,
                              marginLeft: isHov ? '6px' : '0px',
                              transform: isHov ? 'translateX(0px)' : 'translateX(-6px)',
                              transition:
                                'max-width 0.54s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease 0.06s, margin-left 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                          >
                            {s.handle}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </LiquidGlassShowcase>
      </section>

      {/* =================================================================
          Impact Snapshot — Asymmetric Bento Box with Scroll-Tracked Reveal
          ================================================================= */}
      <ImpactBentoSection
        metrics={t.about.metrics}
        label={t.about.metricsLabel}
        isLight={theme === 'light'}
      />

      {/* =================================================================
          What I'm Doing — NO category filters, NO labs, NO boxed SVG icons
          Rich clear explanations + Live Interactive SVG Graphs & Animations
          ================================================================= */}
      <section className="space-y-5 sm:space-y-7">
        <StickySectionHeader
          eyebrow="CAPABILITIES"
          title={t.about.what}
          titleClassName="italic"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {data.services.map((service) => {
              const tags = SERVICE_TAGS[service.icon] || [];
              const extra = CAPABILITY_NOTES[service.icon];
              const isHov = hoveredService === service.icon;

              return (
                <article
                  key={service.icon}
                  onMouseEnter={() => setHoveredService(service.icon)}
                  onMouseLeave={() => setHoveredService((p) => (p === service.icon ? null : p))}
                  className="lg-surface rounded-2xl sm:rounded-[30px] p-4 sm:p-7 flex flex-col justify-between gap-4 sm:gap-6 overflow-hidden"
                >
                  {/* Top: Bare SVG Icon (draws on hover!) + Title + Complete Explanation */}
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <BareServiceIcon type={service.icon} active={isHov} />
                      <h3 className="font-display text-[24px] sm:text-[30px] font-black leading-none m-0 tracking-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p
                      className="text-[14px] sm:text-[15px] leading-[1.64] sm:leading-[1.68] m-0"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {service.description}{' '}
                      {extra && (language === 'de' ? extra.de : extra.en)}
                    </p>
                  </div>

                  {/* Middle: Unified Interactive Showcase (no divider line on Software Tools icon marquee!) */}
                  <div
                    className={service.icon === 'software-tools' ? 'pt-1' : 'pt-4 border-t'}
                    style={service.icon === 'software-tools' ? undefined : { borderColor: 'var(--border)' }}
                  >
                    {service.icon === 'iot' && <IoTSignalGraph />}
                    {service.icon === 'programming' && <ProgrammingBarGraph />}
                    {service.icon === 'it-systems' && <ITSystemsTrendGraph />}
                    {service.icon === 'software-tools' && <ToolsRadialGraph />}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

      {/* Featured Systems Preview Strip */}
      <section className="space-y-5 sm:space-y-6">
        <StickySectionHeader
          eyebrow="SELECTED BUILDS"
          title="Featured Systems"
          right={
            <button
              type="button"
              onClick={() => setActiveTab('Portfolio')}
              className="btn-tactile inline-flex items-center gap-1 font-mono-tech text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-wider accent-text cursor-pointer shrink-0"
            >
              <span>All ({data.projectsData.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {data.projectsData.slice(0, 3).map((project) => {
              const tags = PROJECT_TECH_STACK[project.id]?.shortTags || [];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="lg-surface lg-surface-interactive rounded-2xl sm:rounded-3xl overflow-hidden text-left group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full font-mono-tech text-[9.5px] font-semibold uppercase tracking-wider border"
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
                      <h3 className="font-display text-[22px] sm:text-[26px] font-bold leading-tight m-0">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] leading-relaxed line-clamp-2 m-0" style={{ color: 'var(--ink-secondary)' }}>
                      {project.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

      {/* Photography Showcase — Full dual-row auto-scrolling gallery with lightbox zoom */}
      <PhotographyShowcase />
    </div>
  );
}

/* ==========================================================================
   ImpactBentoSection — Asymmetric 4-tone Bento Box with scroll-tracked reveal
   Mixed weights, unique SVG icons/watermarks, and big Odometer numbers.
   ========================================================================== */
function ImpactBentoSection({
  metrics,
  label,
  isLight,
}: {
  metrics: ReadonlyArray<{ value: string; label: string; sub: string }>;
  label: string;
  isLight: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hasPlayedRef = useRef<boolean[]>(metrics.map(() => false));
  const [entered, setEntered] = useState<boolean[]>(() => metrics.map(() => false));

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smoothVals = metrics.map(() => 1);
    const targetVals = metrics.map(() => 1);
    let raf = 0;

    const tick = () => {
      raf = 0;
      const vh = Math.max(window.innerHeight, 1);
      const enterRange = Math.min(220, vh * 0.3);
      const exitRange = Math.min(140, vh * 0.2);

      let newlyEntered = false;
      let needsMore = false;

      for (let i = 0; i < metrics.length; i++) {
        // Measure the UNTRANSFORMED grid slot wrapper — eliminates transform feedback jitter!
        const slot = slotRefs.current[i];
        const el = tileRefs.current[i];
        if (!slot || !el) continue;

        const rect = slot.getBoundingClientRect();
        const isVisible = rect.top < vh * 0.94 && rect.bottom > 16;

        if (isVisible && !hasPlayedRef.current[i]) {
          hasPlayedRef.current[i] = true;
          newlyEntered = true;
        }

        if (!prefersReduced) {
          const stagger = (i % 4) * 26;
          const enterRaw = (vh - (rect.top + stagger)) / Math.max(enterRange, 1);
          const exitRaw = (rect.bottom - 12) / Math.max(exitRange, 1);
          const pEnter = Math.max(0, Math.min(1, enterRaw));
          const pExit = Math.max(0, Math.min(1, exitRaw));
          const p = Math.min(pEnter, pExit);
          targetVals[i] = p;

          const diff = targetVals[i] - smoothVals[i];
          if (Math.abs(diff) > 0.002) {
            smoothVals[i] += diff * 0.24;
            needsMore = true;
          } else {
            smoothVals[i] = targetVals[i];
          }

          const s = smoothVals[i];
          const e = 1 - Math.pow(1 - s, 3);
          const dir = pExit < pEnter ? -1 : 1;

          el.style.opacity = e.toFixed(3);
          el.style.transform = `translate3d(0, ${((1 - e) * dir * 24).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * e).toFixed(3)})`;
        }
      }

      if (newlyEntered) {
        setEntered([...hasPlayedRef.current]);
      }
      if (needsMore) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    // Snap immediately on first paint so visible tiles don't flash
    tick();
    for (let i = 0; i < metrics.length; i++) {
      smoothVals[i] = targetVals[i];
    }
    tick();
    const t1 = window.setTimeout(onScroll, 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [metrics.length]);

  const tileConfigs = [
    {
      span: 'col-span-2 lg:col-span-5 lg:row-span-2 min-h-[220px] sm:min-h-[300px] p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-4',
      icon: (cls: string) => <Trophy className={cls} strokeWidth={1.65} />,
      wmCls: 'w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 -right-8 -bottom-10',
      numCls: 'text-[96px] sm:text-[136px] lg:text-[168px]',
      firstCls: 'text-[28px] sm:text-[36px] lg:text-[42px]',
      restCls: 'text-[20px] sm:text-[26px] lg:text-[30px]',
      subCls: 'text-[11px] sm:text-[12.5px]',
      tilt: '-rotate-12',
      style: isLight
        ? {
            bg: '#12c244',
            text: '#060d07',
            muted: 'rgba(6, 13, 7, 0.74)',
            border: 'rgba(6, 13, 7, 0.14)',
            wmOp: 0.16,
          }
        : {
            bg: '#0e5f27',
            text: '#f5f7f5',
            muted: 'rgba(245, 247, 245, 0.76)',
            border: 'rgba(74, 255, 119, 0.28)',
            wmOp: 0.16,
          },
    },
    {
      span: 'col-span-2 lg:col-span-7 min-h-[168px] sm:min-h-[192px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6',
      icon: (cls: string) => <Cpu className={cls} strokeWidth={1.65} />,
      wmCls: 'w-40 h-40 sm:w-52 sm:h-52 lg:w-60 lg:h-60 -right-6 -bottom-8',
      numCls: 'text-[80px] sm:text-[108px] lg:text-[128px]',
      firstCls: 'text-[26px] sm:text-[34px] lg:text-[38px]',
      restCls: 'text-[19px] sm:text-[24px] lg:text-[28px]',
      subCls: 'text-[11px] sm:text-[12px]',
      tilt: 'rotate-6',
      style: isLight
        ? {
            bg: '#f5f7f5',
            text: '#0b110c',
            muted: 'rgba(11, 17, 12, 0.64)',
            border: 'rgba(11, 17, 12, 0.12)',
            wmOp: 0.1,
          }
        : {
            bg: '#f5f7f5',
            text: '#0b110c',
            muted: 'rgba(11, 17, 12, 0.66)',
            border: 'rgba(255, 255, 255, 0.8)',
            wmOp: 0.11,
          },
    },
    {
      span: 'col-span-1 lg:col-span-4 min-h-[156px] sm:min-h-[190px] p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-3',
      icon: (cls: string) => <Clock className={cls} strokeWidth={1.65} />,
      wmCls: 'w-32 h-32 sm:w-44 sm:h-44 lg:w-48 lg:h-48 -right-6 -bottom-7',
      numCls: 'text-[46px] sm:text-[72px] lg:text-[84px]',
      firstCls: 'text-[20px] sm:text-[26px] lg:text-[30px]',
      restCls: 'text-[14px] sm:text-[19px] lg:text-[22px]',
      subCls: 'text-[9.5px] sm:text-[11px]',
      tilt: '-rotate-6',
      style: isLight
        ? {
            bg: '#e8ede9',
            text: '#0b110c',
            muted: 'rgba(11, 17, 12, 0.64)',
            border: 'rgba(11, 17, 12, 0.1)',
            wmOp: 0.11,
          }
        : {
            bg: '#1c241e',
            text: '#f5f7f5',
            muted: 'rgba(245, 247, 245, 0.66)',
            border: 'rgba(255, 255, 255, 0.12)',
            wmOp: 0.13,
          },
    },
    {
      span: 'col-span-1 lg:col-span-3 min-h-[156px] sm:min-h-[190px] p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-3',
      icon: (cls: string) => <Globe className={cls} strokeWidth={1.65} />,
      wmCls: 'w-32 h-32 sm:w-44 sm:h-44 lg:w-48 lg:h-48 -right-6 -bottom-7',
      numCls: 'text-[56px] sm:text-[80px] lg:text-[96px]',
      firstCls: 'text-[20px] sm:text-[26px] lg:text-[30px]',
      restCls: 'text-[14px] sm:text-[19px] lg:text-[22px]',
      subCls: 'text-[9.5px] sm:text-[11px]',
      tilt: 'rotate-12',
      style: isLight
        ? {
            bg: '#0b110c',
            text: '#f5f7f5',
            muted: 'rgba(245, 247, 245, 0.68)',
            border: 'rgba(11, 17, 12, 0.2)',
            wmOp: 0.14,
          }
        : {
            bg: '#0b110c',
            text: '#f5f7f5',
            muted: 'rgba(245, 247, 245, 0.66)',
            border: 'rgba(74, 255, 119, 0.24)',
            wmOp: 0.15,
          },
    },
  ];

  return (
    <section ref={sectionRef} aria-label={label} className="space-y-4 sm:space-y-5">
      <div
        className="font-mono-tech text-[11px] uppercase tracking-[0.22em]"
        style={{ color: 'var(--ink-muted)' }}
      >
        {label}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
        {metrics.map((metric, idx) => {
          const cfg = tileConfigs[idx % tileConfigs.length];
          const words = metric.label.trim().split(/\s+/);
          const firstWord = words[0];
          const restWords = words.slice(1).join(' ');

          return (
            <div
              key={metric.label}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              className={
                idx === 0
                  ? 'col-span-2 lg:col-span-5 lg:row-span-2 flex'
                  : idx === 1
                  ? 'col-span-2 lg:col-span-7 flex'
                  : idx === 2
                  ? 'col-span-1 lg:col-span-4 flex'
                  : 'col-span-1 lg:col-span-3 flex'
              }
            >
              <div
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
                className={`group relative w-full overflow-hidden rounded-[24px] sm:rounded-[30px] border cursor-default ${cfg.span}`}
                style={{
                  backgroundColor: cfg.style.bg,
                  borderColor: cfg.style.border,
                  color: cfg.style.text,
                  willChange: 'opacity, transform',
                }}
              >
                {/* Single oversized tilted watermark SVG (no duplicate corner badge!) */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${cfg.wmCls} ${cfg.tilt} group-hover:scale-110 group-hover:rotate-0`}
                  style={{ color: cfg.style.text, opacity: cfg.style.wmOp }}
                >
                  {cfg.icon('w-full h-full')}
                </span>

                {/* Hero Odometer number */}
                <div
                  className={`relative z-10 font-display italic font-black tracking-tight leading-[0.84] pr-2 ${cfg.numCls}`}
                  style={{ color: cfg.style.text }}
                >
                  <OdometerNumber
                    key={`${metric.value}-${entered[idx] ? 'in' : 'out'}`}
                    value={metric.value}
                    replayOnHover
                  />
                </div>

                {/* Mixed bold + light editorial typography */}
                <div className={`relative z-10 flex flex-col gap-0.5 ${idx === 1 ? 'sm:items-end sm:text-right sm:pb-1.5 sm:pr-6' : ''}`}>
                  <div className="leading-[0.98] tracking-tight flex flex-wrap items-baseline gap-x-1.5">
                    <span className={`font-display italic font-black uppercase ${cfg.firstCls}`}>
                      {firstWord}
                    </span>
                    {restWords && (
                      <span className={`font-display italic font-normal uppercase opacity-80 ${cfg.restCls}`}>
                        {restWords}
                      </span>
                    )}
                  </div>
                  <div
                    className={`font-mono-tech uppercase tracking-[0.09em] ${cfg.subCls}`}
                    style={{ color: cfg.style.muted }}
                  >
                    {metric.sub}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
