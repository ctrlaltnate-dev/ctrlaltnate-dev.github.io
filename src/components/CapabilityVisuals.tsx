import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Code2, Cpu, Server, Terminal as TerminalIcon, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useInViewport } from '../hooks/useInViewport';
import { OdometerNumber, SvgStrokeSwap } from './MotionPrimitives';

/* ==========================================================================
   Bare Accent SVG Icon (NO rounded box around icon!)
   ========================================================================== */
export function BareServiceIcon({
  type,
  active,
}: {
  type: 'iot' | 'programming' | 'it-systems' | 'software-tools';
  active: boolean;
}) {
  const key = `${type}-${active ? 'hov' : 'idl'}`;
  return (
    <span className="inline-flex items-center justify-center accent-text shrink-0">
      <SvgStrokeSwap iconKey={key} duration={0.55}>
        {type === 'iot' && <Cpu className="w-8 h-8" strokeWidth={1.65} />}
        {type === 'programming' && <Code2 className="w-8 h-8" strokeWidth={1.65} />}
        {type === 'it-systems' && <Server className="w-8 h-8" strokeWidth={1.65} />}
        {type === 'software-tools' && <Wrench className="w-8 h-8" strokeWidth={1.65} />}
      </SvgStrokeSwap>
    </span>
  );
}

/* ==========================================================================
   1. IoT & Electronics — Minimal 3-Stage End-to-End Hardware Flow
   Instantly readable: Sensor -> Controller -> Cloud with animated signal pulse!
   ========================================================================== */
export function IoTSignalGraph() {
  const { language } = useApp();
  const [step, setStep] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(rootRef, '120px 0px', false);

  const stages = [
    {
      id: 'sense',
      titleEn: 'Sense',
      titleDe: 'Erfassen',
      sub: language === 'de' ? 'Sensoren · Bauteile' : 'Sensors · Modules',
      descEn: 'Interfacing sensors & electronic components',
      descDe: 'Sensoren & Elektronikbauteile anbinden',
    },
    {
      id: 'process',
      titleEn: 'Process',
      titleDe: 'Verarbeiten',
      sub: language === 'de' ? 'MCU · Boards · PCB' : 'MCU · Boards · PCB',
      descEn: 'Microcontroller firmware & custom circuit boards',
      descDe: 'Mikrocontroller-Firmware & eigene Leiterplatten',
    },
    {
      id: 'connect',
      titleEn: 'Connect',
      titleDe: 'Übertragen',
      sub: 'Embedded · Cloud · IoT',
      descEn: 'Real-time communication, alerts & control',
      descDe: 'Echtzeit-Kommunikation, Alerts & Steuerung',
    },
  ];

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % stages.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [stages.length, inView]);

  const active = stages[step];

  return (
    <div ref={rootRef} className="space-y-4 py-1">
      {/* Clean horizontal 3-node connected pipeline (frameless, works seamlessly in Light & Dark) */}
      <div className="relative flex items-start justify-between gap-2">
        {/* Continuous connecting rail */}
        <span
          aria-hidden="true"
          className="absolute left-[14%] right-[14%] top-[13px] h-[2px] rounded-full"
          style={{ backgroundColor: 'var(--border-strong)' }}
        />
        {/* Animated active progress segment */}
        <span
          aria-hidden="true"
          className="absolute left-[14%] top-[13px] h-[2px] rounded-full"
          style={{
            width: step === 0 ? '0%' : step === 1 ? '36%' : '72%',
            backgroundColor: 'var(--accent)',
            boxShadow: '0 0 8px rgba(var(--accent-rgb), 0.6)',
            transition: 'width 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {stages.map((st, idx) => {
          const isReached = idx <= step;
          const isCurrent = idx === step;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStep(idx)}
              className="relative z-10 flex-1 flex flex-col items-center text-center gap-1.5 cursor-pointer bg-transparent border-0 p-0"
            >
              <span
                className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: isReached ? 'var(--accent)' : 'var(--bg-elevated)',
                  borderColor: isReached ? 'var(--accent)' : 'var(--border-strong)',
                  boxShadow: isCurrent ? '0 0 14px rgba(var(--accent-rgb), 0.55)' : 'none',
                  transform: isCurrent ? 'scale(1.12)' : 'scale(1)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: isReached ? 'var(--accent-ink)' : 'var(--ink-muted)',
                  }}
                />
              </span>

              <span
                className="font-display italic text-[17px] sm:text-[19px] font-black uppercase leading-none transition-colors"
                style={{ color: isCurrent ? 'var(--accent)' : 'var(--ink)' }}
              >
                {language === 'de' ? st.titleDe : st.titleEn}
              </span>
              <span
                className="font-mono-tech text-[9.5px] sm:text-[10px] leading-tight"
                style={{ color: 'var(--ink-muted)' }}
              >
                {st.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Concise 1-line highlighted caption explaining the active stage */}
      <div
        className="text-center font-mono-tech text-[11px] font-medium pt-1 transition-opacity duration-300"
        style={{ color: 'var(--ink-secondary)' }}
      >
        <span className="font-bold accent-text mr-1.5">
          {language === 'de' ? active.titleDe : active.titleEn}:
        </span>
        <span>{language === 'de' ? active.descDe : active.descEn}</span>
      </div>
    </div>
  );
}

/* ==========================================================================
   2. Programming — TRUE INFINITE-LOOP FM Radio Tuner + Self-Drawing SVG
   Only the Programming card uses the iconic FM Tuner sliding dial!
   ========================================================================== */
interface LangShowcaseItem {
  id: string;
  name: string;
  en: string;
  de: string;
  roleEn: string;
  roleDe: string;
}

function LanguageLineSvg({ id, svgRef }: { id: string; svgRef: React.RefObject<SVGSVGElement | null> }) {
  const common = {
    fill: 'none',
    stroke: 'var(--accent)',
    strokeWidth: 3.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (id === 'python') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <path
          {...common}
          d="M59 16 C38 16 38 25 38 35 V47 H61 V52 H29 C19 52 14 59 14 70 C14 81 20 88 29 88 H38 V75 C38 66 45 59 54 59 H74 C81 59 86 54 86 47 V35 C86 24 78 16 59 16 Z"
        />
        <path
          {...common}
          d="M61 104 C82 104 82 95 82 85 V73 H59 V68 H91 C101 68 106 61 106 50 C106 39 100 32 91 32 H82 V45 C82 54 75 61 66 61 H46 C39 61 34 66 34 73 V85 C34 96 42 104 61 104 Z"
        />
        <circle {...common} cx="49" cy="30" r="3.5" />
        <circle {...common} cx="71" cy="90" r="3.5" />
      </svg>
    );
  }

  if (id === 'cpp') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <polygon {...common} points="60,12 102,36 102,84 60,108 18,84 18,36" />
        <path {...common} d="M68 44 A20 20 0 1 0 68 76" />
        <path {...common} d="M76 54 V66 M70 60 H82" />
        <path {...common} d="M92 54 V66 M86 60 H98" />
      </svg>
    );
  }

  if (id === 'react') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <ellipse {...common} cx="60" cy="60" rx="46" ry="17" />
        <ellipse {...common} cx="60" cy="60" rx="46" ry="17" transform="rotate(60 60 60)" />
        <ellipse {...common} cx="60" cy="60" rx="46" ry="17" transform="rotate(120 60 60)" />
        <circle {...common} cx="60" cy="60" r="6.5" />
      </svg>
    );
  }

  if (id === 'swift') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <path
          {...common}
          d="M20 82 C42 96 74 96 92 78 C98 84 102 90 104 94 C106 82 100 66 88 54 C92 42 86 24 72 16 C78 30 76 44 68 54 C54 42 36 28 24 22 C36 38 48 52 58 62 C44 54 26 42 18 36 C28 52 44 68 58 76 C44 82 32 84 20 82 Z"
        />
      </svg>
    );
  }

  if (id === 'ts') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <rect {...common} x="16" y="16" width="88" height="88" rx="14" />
        <path {...common} d="M36 52 H66 M51 52 V88" />
        <path {...common} d="M90 56 C86 51 74 51 72 60 C70 68 88 68 88 78 C88 86 76 88 70 82" />
      </svg>
    );
  }

  if (id === 'nodejs') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <polygon {...common} points="60,12 102,36 102,84 60,108 18,84 18,36" />
        <path {...common} d="M40 76 V44 L66 76 V44" />
        <path {...common} d="M84 52 C80 46 72 48 72 54 C72 60 84 60 84 68 C84 74 75 76 70 72" />
      </svg>
    );
  }

  if (id === 'nextjs') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <circle {...common} cx="60" cy="60" r="44" />
        <path {...common} d="M42 82 V40 L86 96" />
        <line {...common} x1="76" y1="40" x2="76" y2="70" />
      </svg>
    );
  }

  if (id === 'go') {
    return (
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <path {...common} d="M18 52 H34 M12 64 H30 M20 76 H34" />
        <path {...common} d="M68 48 C62 40 44 42 42 60 C40 78 58 84 68 74 V62 H56" />
        <ellipse {...common} cx="90" cy="60" rx="14" ry="18" />
      </svg>
    );
  }

  return (
    <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <polygon {...common} points="20,20 100,20 60,60 100,100 20,100" />
      <line {...common} x1="20" y1="100" x2="60" y2="60" />
      <line {...common} x1="20" y1="60" x2="60" y2="20" />
    </svg>
  );
}

function InfiniteFmTunerBar({
  labels,
  virtualIdx,
  onSelectReal,
}: {
  labels: string[];
  virtualIdx: number;
  onSelectReal: (realIdx: number) => void;
}) {
  const n = labels.length;
  // Tripled array lets the strip slide continuously forever left without snapping back!
  const extended = [...labels, ...labels, ...labels];
  const centerIdx = n + ((((virtualIdx % n) + n) % n));
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [shiftX, setShiftX] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const compute = () => {
      const track = trackRef.current;
      const btn = itemRefs.current[centerIdx];
      if (!track || !btn) return;
      const btnCenter = btn.offsetLeft + btn.offsetWidth / 2;
      const trackCenter = track.offsetWidth / 2;
      setShiftX(trackCenter - btnCenter);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [centerIdx, n]);

  // Brief non-animated recenter only when mounting or resizing
  useEffect(() => {
    setInstant(true);
    const id = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="relative z-10 w-full select-none pt-1">
      <div className="relative h-3.5 flex items-end justify-between px-2 overflow-hidden pointer-events-none">
        {Array.from({ length: 29 }).map((_, i) => {
          const isMajor = i % 4 === 0;
          return (
            <span
              key={i}
              className="w-[1px] rounded-full"
              style={{
                height: isMajor ? '7px' : '3.5px',
                backgroundColor: 'var(--ink-muted)',
                opacity: isMajor ? 0.35 : 0.16,
              }}
            />
          );
        })}
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[2px] h-3.5 rounded-full"
          style={{
            backgroundColor: 'var(--accent)',
            boxShadow: '0 0 8px rgba(var(--accent-rgb), 0.7)',
          }}
        />
      </div>

      <div
        ref={trackRef}
        className="relative overflow-hidden py-1.5"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)',
        }}
      >
        <div
          className="flex items-center gap-6 w-max"
          style={{
            transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0)`,
            transition: instant ? 'none' : 'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {extended.map((label, idx) => {
            const dist = Math.abs(idx - centerIdx);
            const isAct = dist === 0;
            const opacity = isAct ? 1 : dist === 1 ? 0.44 : 0.2;
            const realIdx = idx % n;
            return (
              <button
                key={`${label}-${idx}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectReal(realIdx)}
                className="font-mono-tech text-[11px] whitespace-nowrap cursor-pointer bg-transparent border-0 p-0 px-1"
                style={{
                  color: isAct ? 'var(--accent)' : 'var(--ink-secondary)',
                  fontWeight: isAct ? 700 : 500,
                  opacity,
                  transform: isAct ? 'scale(1.08)' : 'scale(0.95)',
                  transition: 'opacity 0.42s ease, transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ProgrammingBarGraph() {
  const { language } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const [seed, setSeed] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const items: LangShowcaseItem[] = [
    {
      id: 'ts',
      name: 'JS / TS',
      roleEn: 'Full-Stack Languages',
      roleDe: 'Full-Stack-Sprachen',
      en: 'Type-safe frontends, RESTful APIs & interactive web apps.',
      de: 'Typsichere Frontends, RESTful APIs & interaktive Web-Apps.',
    },
    {
      id: 'nextjs',
      name: 'Next.js / React',
      roleEn: 'Modern Web UI',
      roleDe: 'Modernes Web-UI',
      en: 'Responsive dashboards, e-commerce & hackathon portals on Vercel.',
      de: 'Responsive Dashboards, E-Commerce & Portale auf Vercel.',
    },
    {
      id: 'nodejs',
      name: 'Node / Express',
      roleEn: 'Backend & Databases',
      roleDe: 'Backend & Datenbanken',
      en: 'REST APIs, auth flows & CRUD services with PostgreSQL / MongoDB.',
      de: 'REST-APIs, Auth & CRUD-Services mit PostgreSQL / MongoDB.',
    },
    {
      id: 'go',
      name: 'Go',
      roleEn: 'Systems & APIs',
      roleDe: 'Systeme & APIs',
      en: 'Lightweight concurrent services & fast backend tooling.',
      de: 'Leichtgewichtige, performante Backend-Services.',
    },
    {
      id: 'python',
      name: 'Python',
      roleEn: 'AI & Signal Processing',
      roleDe: 'KI & Signalverarbeitung',
      en: 'Biomedical ECG models, image processing & quick automation scripts.',
      de: 'Biomedizinische EKG-Modelle, Bildverarbeitung & Automatisierung.',
    },
    {
      id: 'cpp',
      name: 'C / C++',
      roleEn: 'Embedded Firmware',
      roleDe: 'Embedded-Firmware',
      en: 'Low-latency ESP32 & Arduino drivers, sensors & custom PCB logic.',
      de: 'ESP32- & Arduino-Treiber, Sensoren & Echtzeit-Steuerlogik.',
    },
    {
      id: 'swift',
      name: 'Swift',
      roleEn: 'iOS Native Apps',
      roleDe: 'Native iOS-Apps',
      en: 'Clean mobile clients paired with Bluetooth & cloud IoT devices.',
      de: 'Mobile Apps gekoppelt mit Bluetooth- & Cloud-IoT-Geräten.',
    },
    {
      id: 'kotlin',
      name: 'Kotlin',
      roleEn: 'Android Mobile',
      roleDe: 'Android-Apps',
      en: 'Connected Android interfaces for alerts, maps & device control.',
      de: 'Android-Apps für Warnungen, Karten & Gerätesteuerung.',
    },
  ];

  useEffect(() => {
    const id = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % items.length);
    }, 3200);
    return () => window.clearTimeout(id);
  }, [activeIdx, seed, items.length]);

  useEffect(() => {
    const svg = svgRef.current;
    const copy = copyRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline();
    if (svg) {
      const shapes = svg.querySelectorAll<SVGGeometryElement>('path, polygon, ellipse, circle, line');
      shapes.forEach((el, idx) => {
        const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 160;
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.95 });
        tl.to(el, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.out' }, idx * 0.09);
      });
      tl.fromTo(
        svg,
        { scale: 0.9, rotate: -6, opacity: 0 },
        { scale: 1, rotate: -4, opacity: 1, duration: 0.72, ease: 'expo.out' },
        0
      );
    }
    if (copy) {
      tl.fromTo(
        copy,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out', clearProps: 'transform' },
        0.04
      );
    }
    return () => {
      tl.kill();
    };
  }, [activeIdx]);

  const current = items[activeIdx];

  return (
    <div className="relative min-h-[160px] flex flex-col justify-between gap-4">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-4 -bottom-5 sm:-right-3 sm:-bottom-4 w-36 h-36 sm:w-44 sm:h-44 opacity-75"
      >
        <LanguageLineSvg key={current.id} id={current.id} svgRef={svgRef} />
      </div>

      <div ref={copyRef} className="relative z-10 pr-28 sm:pr-40 space-y-1.5">
        <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] accent-text">
          {language === 'de' ? current.roleDe : current.roleEn}
        </div>
        <div className="font-display italic text-[36px] sm:text-[44px] font-black uppercase leading-[0.95] tracking-tight" style={{ color: 'var(--ink)' }}>
          {current.name}
        </div>
        <p className="text-[13.5px] leading-snug m-0 max-w-[34ch]" style={{ color: 'var(--ink-secondary)' }}>
          {language === 'de' ? current.de : current.en}
        </p>
      </div>

      <InfiniteFmTunerBar
        labels={items.map((item) => item.name)}
        virtualIdx={activeIdx}
        onSelectReal={(idx) => {
          setActiveIdx(idx);
          setSeed((s) => s + 1);
        }}
      />
    </div>
  );
}

/* ==========================================================================
   3. IT Systems — Live CLI / Terminal Ops Check Console
   Distinct terminal-command style showing real verified ops metrics!
   ========================================================================== */
export function ITSystemsTrendGraph() {
  const opsRef = useRef<HTMLDivElement>(null);
  const opsInView = useInViewport(opsRef, '120px 0px', false);
  const [tick, setTick] = useState(0);

  const SPIN_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧'];
  const BLOCKS = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];

  const SERVICES = [
    { name: 'cctv-nvr', proto: 'RTSP/PoE', msg: 'cams=8/8 rec=h265 loss=0.0%', tag: 'REC' },
    { name: 'print-auth', proto: 'IPP/LDAP', msg: 'policy=rbac queue=0 jobs=42', tag: 'OK' },
    { name: 'dmx-audio', proto: 'Art-Net', msg: 'u=1 ch=512 foh=locked 0.2ms', tag: 'SYNC' },
    { name: 'win-deploy', proto: 'PXE/WIM', msg: 'img=win11-pro drivers=ok 100%', tag: 'DONE' },
    { name: 'fw-flasher', proto: 'USB/DFU', msg: 'handheld=v2.4.1 crc32=pass', tag: 'OK' },
    { name: 'hw-repair', proto: 'PSU/DIAG', msg: 'rail=12.0V esr=ok temp=36C', tag: 'PASS' },
  ];

  useEffect(() => {
    if (!opsInView) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 10000);
    }, 320);
    return () => window.clearInterval(id);
  }, [opsInView]);

  // Animated ASCII sparkline (28 live bars scrolling continuously)
  const sparkline = Array.from({ length: 28 }, (_, i) => {
    const wave =
      Math.sin((i + tick) * 0.48) * 0.42 +
      Math.cos((i + tick * 0.7) * 0.25) * 0.3 +
      0.55;
    const idx = Math.max(0, Math.min(BLOCKS.length - 1, Math.round(wave * (BLOCKS.length - 1))));
    return BLOCKS[idx];
  }).join('');

  // Live ASCII progress bar for link/CPU telemetry
  const loadPct = Math.round(34 + (Math.sin(tick * 0.22) * 0.5 + 0.5) * 28);
  const filled = Math.round(loadPct / 10);
  const asciiBar = `${'█'.repeat(filled)}${'░'.repeat(10 - filled)}`;

  // Rolling live timestamp & visible log stream (4 lines at a time)
  const baseSec = (tick * 2) % 60;
  const baseMin = (24 + Math.floor((tick * 2) / 60)) % 60;
  const fmtTime = (offset: number) => {
    const total = baseMin * 60 + baseSec + offset;
    const mm = String(Math.floor(total / 60) % 60).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    return `08:${mm}:${ss}`;
  };

  const headIdx = Math.floor(tick / 3) % SERVICES.length;
  const visibleLogs = [0, 1, 2, 3].map((offset) => {
    const svc = SERVICES[(headIdx + offset) % SERVICES.length];
    return { svc, time: fmtTime(offset - 3), active: offset === 3 };
  });

  const spinner = SPIN_FRAMES[tick % SPIN_FRAMES.length];
  const rttMs = 9 + ((tick * 3) % 7);

  return (
    <div
      ref={opsRef}
      className="relative isolate rounded-2xl border overflow-hidden font-mono-tech select-none"
      style={{
        backgroundColor: '#050a06',
        borderColor: 'rgba(57, 255, 20, 0.2)',
        boxShadow: 'inset 0 0 28px rgba(57, 255, 20, 0.04)',
      }}
    >
      {/* Subtle CRT scanline texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #39ff14 0px, #39ff14 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Authentic terminal title bar */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/10 bg-[#0b130c] text-[10px]">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/85 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/85 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/85 shrink-0" />
          <span className="ml-2 text-[#9ec4a2] truncate">
            <TerminalIcon className="w-3 h-3 inline -mt-0.5 mr-1 text-[#39ff14]" />
            sysops@ctrlaltnate: ~ — tty0
          </span>
        </div>
        <span className="shrink-0 text-[#39ff14] font-semibold tabular-nums">
          {spinner} {rttMs}ms
        </span>
      </div>

      {/* Live ASCII canvas telemetry strip */}
      <div className="relative z-20 px-3.5 pt-2.5 pb-2 border-b border-white/10 text-[10px] space-y-1.5 bg-[#071008]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#8cb390] tracking-wider">┌─ NET_TX/RX ────────────</span>
          <span className="text-[#39ff14] tabular-nums tracking-[0.04em] overflow-hidden whitespace-nowrap">
            {sparkline}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#8cb390] tracking-wider">└─ SYS_LOAD [{asciiBar}]</span>
          <span className="text-[#d6f5d8] tabular-nums font-semibold">
            {loadPct}% · UP 99.98%
          </span>
        </div>
      </div>

      {/* Rolling live daemon log stream */}
      <div className="relative z-20 px-3.5 py-2.5 space-y-1 text-[10.5px] leading-[1.45]">
        <div className="text-[#9ec4a2] flex items-center gap-1.5 pb-0.5">
          <span className="text-[#39ff14] font-bold">$</span>
          <span className="text-[#f4f9f4]">journalctl -f --unit=infra.*</span>
        </div>

        {visibleLogs.map(({ svc, time, active }, i) => (
          <div
            key={`${svc.name}-${i}`}
            className="flex items-center justify-between gap-2 px-1.5 py-0.5 rounded transition-colors duration-200"
            style={{
              backgroundColor: active ? 'rgba(57, 255, 20, 0.1)' : 'transparent',
              color: active ? '#f4f9f4' : `rgba(214, 245, 216, ${0.38 + i * 0.12})`,
            }}
          >
            <div className="min-w-0 truncate flex items-center gap-1.5">
              <span className="text-[#69916d] tabular-nums shrink-0">{time}</span>
              <span
                className="font-bold shrink-0"
                style={{ color: active ? '#39ff14' : '#8cb390' }}
              >
                {svc.name}
              </span>
              <span className="hidden sm:inline opacity-65 truncate">
                [{svc.proto}] {svc.msg}
              </span>
            </div>
            <span
              className="shrink-0 text-[9px] px-1.5 py-[1px] rounded font-bold tracking-wider"
              style={{
                backgroundColor: active
                  ? 'rgba(57, 255, 20, 0.22)'
                  : 'rgba(255, 255, 255, 0.06)',
                color: active ? '#4aff77' : 'rgba(214, 245, 216, 0.55)',
              }}
            >
              {active ? `${spinner} ${svc.tag}` : svc.tag}
            </span>
          </div>
        ))}

        <div className="pt-0.5 text-[10px] text-[#69916d] flex items-center gap-1">
          <span className="text-[#39ff14]">&gt;</span>
          <span>awaiting frames</span>
          <span className="inline-block w-1.5 h-3 bg-[#39ff14] animate-underscore-blink" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. Software Tools — Architectural Workbench Bento Dock (Cohesive & Balanced)
   Framed app tiles matching IT Systems terminal height, zero floating clutter.
   ========================================================================== */
const TOOL_ICONS = [
  { id: 'vscode', alt: 'VS Code', role: 'Code & Debug', src: '/assets/images/icon-vscode.png', glow: '#22a7f0' },
  { id: 'kicad', alt: 'KiCad', role: 'PCB & Schematic', src: '/assets/images/icon-kicad.png', glow: '#ff8a3d' },
  { id: 'photoshop', alt: 'Photoshop', role: 'Graphics & UI', src: '/assets/images/icon-photoshop.png', glow: '#31a8ff' },
  { id: 'lightroom', alt: 'Lightroom', role: 'Color Grading', src: '/assets/images/icon-lightroom.png', glow: '#5cc8ff' },
  { id: 'finalcut', alt: 'Final Cut', role: 'Video Post', src: '/assets/images/icon-finalcut.png', glow: '#b26bff' },
  { id: 'office', alt: 'MS Office', role: 'Docs & Sheets', src: '/assets/images/icon-office.png', glow: '#ff6438' },
];

export function ToolsRadialGraph() {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const toolsRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(toolsRef, '120px 0px', false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || hoveredIdx !== null) return;
    const id = window.setInterval(() => {
      setActiveIdx((p) => (p + 1) % TOOL_ICONS.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [inView, hoveredIdx]);

  const currentIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activeTool = TOOL_ICONS[currentIdx];

  return (
    <div
      ref={toolsRef}
      className="rounded-2xl border p-3.5 sm:p-4 space-y-3"
      style={{
        backgroundColor: isLight ? 'rgba(11, 17, 12, 0.03)' : 'rgba(6, 11, 7, 0.68)',
        borderColor: isLight ? 'rgba(11, 17, 12, 0.1)' : 'rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Clean header bar mirroring IT Systems terminal rhythm */}
      <div
        className="flex items-center justify-between gap-2 pb-2 border-b font-mono-tech text-[10px] uppercase tracking-[0.16em]"
        style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
      >
        <span>WORKBENCH · {TOOL_ICONS.length} TOOLS</span>
        <span
          className="inline-flex items-center gap-1.5 font-semibold"
          style={{ color: isLight ? 'var(--ink)' : '#f5f7f5' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{
              backgroundColor: activeTool.glow,
              boxShadow: `0 0 8px ${activeTool.glow}`,
            }}
          />
          <span>{activeTool.alt}</span>
        </span>
      </div>

      {/* Unified 3×2 Bento app grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {TOOL_ICONS.map((tool, idx) => {
          const isAct = idx === currentIdx;
          return (
            <div
              key={tool.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative rounded-xl border p-2.5 sm:p-3 flex flex-col items-start gap-2.5 cursor-default transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                backgroundColor: isAct
                  ? isLight
                    ? '#ffffff'
                    : 'rgba(255, 255, 255, 0.065)'
                  : isLight
                  ? 'rgba(255, 255, 255, 0.52)'
                  : 'rgba(255, 255, 255, 0.025)',
                borderColor: isAct
                  ? `${tool.glow}66`
                  : isLight
                  ? 'rgba(11, 17, 12, 0.08)'
                  : 'rgba(255, 255, 255, 0.08)',
                boxShadow: isAct
                  ? `0 10px 24px -14px ${tool.glow}aa, inset 0 1px 0 rgba(255,255,255,${isLight ? 0.9 : 0.16})`
                  : 'none',
                transform: isAct ? 'translateY(-2px)' : 'none',
              }}
            >
              {/* Uniform rounded icon well */}
              <div className="w-full flex items-center justify-between gap-2">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-[12px] p-1.5 flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundColor: isLight ? 'rgba(11, 17, 12, 0.04)' : 'rgba(0, 0, 0, 0.36)',
                    borderColor: isAct ? `${tool.glow}4d` : isLight ? 'rgba(11,17,12,0.06)' : 'rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={tool.src}
                    alt={tool.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full transition-opacity duration-300"
                  style={{
                    backgroundColor: tool.glow,
                    opacity: isAct ? 1 : 0.22,
                    boxShadow: isAct ? `0 0 8px ${tool.glow}` : 'none',
                  }}
                />
              </div>

              <div className="min-w-0 w-full">
                <div
                  className="font-display italic font-black uppercase text-[17px] sm:text-[18px] leading-none truncate tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {tool.alt}
                </div>
                <div
                  className="font-mono-tech text-[9px] uppercase tracking-[0.08em] mt-1 truncate"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {tool.role}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
