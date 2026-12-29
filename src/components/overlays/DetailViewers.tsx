import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Activity,
  Atom,
  AudioWaveform,
  Award,
  BellRing,
  Blocks,
  Bluetooth,
  Box,
  Braces,
  BrainCircuit,
  Bus,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircuitBoard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  ExternalLink,
  FileCode2,
  Fingerprint,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  HeartPulse,
  Layers,
  LayoutDashboard,
  Lock,
  Map as MapIcon,
  MapPin,
  Microchip,
  Monitor,
  MonitorSmartphone,
  Navigation,
  Network,
  Nfc,
  Palette,
  PenTool,
  Power,
  Radar,
  Radio,
  RefreshCw,
  Rocket,
  Router,
  ScanEye,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  Volume2,
  Wallet,
  Wifi,
  Wind,
  Workflow,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { RichContentBlock } from '../../types/portfolio';
import { PROJECT_TECH_STACK } from '../../data/projectTechStack';
import { matchBrandColor, TechBrandSvg } from '../TechBrandIcon';
import { overlayBackdropStyle } from './OverlayPrimitives';
import { OdometerNumber, SvgStrokeSwap } from '../MotionPrimitives';

/* ==========================================================================
   Fullscreen Gallery Lightbox (GSAP smooth open / close / directional slide)
   ========================================================================== */
function FullscreenLightbox({
  images,
  index,
  onClose,
  onChange,
}: {
  images: string[];
  index: number;
  onClose: () => void;
  onChange: (next: number) => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const smoothClose = useCallback(() => {
    const el = overlayRef.current;
    if (!el) {
      onClose();
      return;
    }
    gsap.to(el, {
      opacity: 0,
      scale: 0.98,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: onClose,
    });
  }, [onClose]);

  useEffect(() => {
    if (overlayRef.current) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    }
  }, []);

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 0.93 },
        { opacity: 1, scale: 1, duration: 0.42, ease: 'expo.out' }
      );
    }
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        smoothClose();
      } else if (e.key === 'ArrowLeft') {
        onChange((index - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onChange((index + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [images.length, index, smoothClose, onChange]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Image lightbox"
      className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
      onClick={smoothClose}
    >
      <button
        type="button"
        onClick={smoothClose}
        aria-label="Close lightbox"
        className="btn-close-x btn-close-x--dark absolute top-5 right-5 w-11 h-11"
      >
        <X className="w-5 h-5" />
      </button>
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="btn-tactile absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % images.length);
            }}
            aria-label="Next image"
            className="btn-tactile absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
      <img
        ref={imgRef}
        src={images[index]}
        alt={`Gallery item ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-[85vh] rounded-3xl object-contain shadow-2xl"
      />
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono-tech text-[11.5px] font-semibold text-white/85 px-4 py-1.5 rounded-full bg-black/60 border border-white/15">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

const BENTO_ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  activity: Activity,
  atom: Atom,
  audiowaveform: AudioWaveform,
  award: Award,
  bell: BellRing,
  blocks: Blocks,
  bluetooth: Bluetooth,
  box: Box,
  braces: Braces,
  braincircuit: BrainCircuit,
  bus: Bus,
  camera: Camera,
  check: CheckCircle2,
  circuitboard: CircuitBoard,
  cloud: Cloud,
  code2: Code2,
  compass: Compass,
  cpu: Cpu,
  creditcard: CreditCard,
  database: Database,
  filecode2: FileCode2,
  fingerprint: Fingerprint,
  flame: Flame,
  gauge: Gauge,
  gitbranch: GitBranch,
  globe: Globe,
  heartpulse: HeartPulse,
  layers: Layers,
  layoutdashboard: LayoutDashboard,
  lock: Lock,
  map: MapIcon,
  mappin: MapPin,
  microchip: Microchip,
  monitor: Monitor,
  monitorsmartphone: MonitorSmartphone,
  navigation: Navigation,
  network: Network,
  nfc: Nfc,
  palette: Palette,
  pentool: PenTool,
  power: Power,
  radar: Radar,
  radio: Radio,
  refreshcw: RefreshCw,
  rocket: Rocket,
  router: Router,
  scaneye: ScanEye,
  shield: ShieldCheck,
  sliders: Sliders,
  smartphone: Smartphone,
  sparkles: Sparkles,
  target: Target,
  terminal: Terminal,
  volume2: Volume2,
  wallet: Wallet,
  wifi: Wifi,
  wind: Wind,
  workflow: Workflow,
  zap: Zap,
};

const BENTO_FALLBACK_KEYS = [
  'cpu', 'layers', 'network', 'radar', 'workflow', 'blocks', 'compass',
  'globe', 'sliders', 'lock', 'fingerprint', 'terminal', 'rocket', 'target', 'box', 'award',
];

/**
 * Guarantees ZERO duplicate icons inside any single Bento block group
 * while picking the best semantic icon match for each description.
 */
function pickUniqueBentoIcon(
  text: string,
  used: Set<string>,
  className = 'w-6 h-6'
): React.ReactNode {
  const t = text.toLowerCase();
  const candidates: string[] = [];
  // Exact tech-stack item matches first
  if (/(auto window|window vent|vent)/.test(t)) candidates.push('wind');
  if (/(ads1293|ekg|ecg|heart|myokard)/.test(t)) candidates.push('heartpulse', 'activity', 'audiowaveform');
  if (/(ptb.*dataset|dataset)/.test(t)) candidates.push('database', 'heartpulse');
  if (/(fdm dsp|dsp)/.test(t)) candidates.push('audiowaveform', 'activity');
  if (/(knn|svm|machine learning|ki-modell|ai model)/.test(t)) candidates.push('braincircuit', 'sparkles');
  if (/(i2s|audio|dac|speaker|sprach)/.test(t)) candidates.push('volume2', 'audiowaveform');
  if (/(nfc|rfid|rc522)/.test(t)) candidates.push('nfc', 'creditcard', 'wifi');
  if (/(kicad|schematic)/.test(t)) candidates.push('pentool', 'circuitboard');
  if (/(custom pcb|pcb)/.test(t)) candidates.push('circuitboard', 'microchip');
  if (/(arduino|esp32|mcu|iot controller|iot device|microcontroller)/.test(t)) candidates.push('microchip', 'router', 'cpu');
  if (/(raspberry pi)/.test(t)) candidates.push('cpu', 'microchip');
  if (/(react)/.test(t)) candidates.push('atom', 'layoutdashboard');
  if (/(python)/.test(t)) candidates.push('terminal', 'filecode2', 'code2');
  if (/(c\s*\/\s*c\+\+|c\+\+)/.test(t)) candidates.push('braces', 'code2', 'filecode2');
  if (/(html)/.test(t)) candidates.push('code2', 'globe');
  if (/(css)/.test(t)) candidates.push('palette', 'layers');
  if (/(swift|ios)/.test(t)) candidates.push('smartphone', 'code2');
  if (/(firebase auth|auth\b)/.test(t)) candidates.push('shield', 'lock');
  if (/(firebase rtdb|firebase)/.test(t)) candidates.push('flame', 'database', 'cloud');
  if (/(wi-fi|wifi)/.test(t)) candidates.push('wifi', 'refreshcw');
  if (/(http.*sync|state sync)/.test(t)) candidates.push('refreshcw', 'network');
  if (/(bluetooth|ble\b|hc-05)/.test(t)) candidates.push('bluetooth', 'radio');
  if (/(oled)/.test(t)) candidates.push('monitor', 'layoutdashboard');
  if (/(lvgl|gui)/.test(t)) candidates.push('layoutdashboard', 'monitor');
  if (/(geofenc)/.test(t)) candidates.push('radar', 'map');
  if (/(reverse geocod)/.test(t)) candidates.push('compass', 'mappin');
  if (/(google maps|maps api)/.test(t)) candidates.push('map', 'navigation');
  if (/(gps alert|gps module|gps)/.test(t)) candidates.push('mappin', 'navigation');
  if (/(imu|fall sensor)/.test(t)) candidates.push('activity', 'gauge');
  if (/(camera|image|photo|foto|shutter|detect|bewegung|erkenn|vision)/.test(t)) candidates.push('scaneye', 'camera', 'radar');
  if (/(mobile app notify|notify|notification|alert|warn|alarm|benachrichtig)/.test(t)) candidates.push('bell', 'shield', 'zap');
  // Broader semantic matches for Highlights / Workflow tiles
  if (/(award|prize|winner|place|preis|platz|gewinn|royal)/.test(t)) candidates.push('award', 'target', 'rocket');
  if (/(transport|bus|van|vehicle|fahrzeug|check-in|check-out|boarding)/.test(t)) candidates.push('bus', 'mappin', 'compass');
  if (/(finanz|financial|payment|zahlung|preis|cost|kosten|billing)/.test(t)) candidates.push('wallet', 'sliders', 'check');
  if (/(plattform|cross-platform|desktop|webzugang|multi-platform|browser)/.test(t)) candidates.push('monitorsmartphone', 'globe', 'monitor');
  if (/(fsm|state machine|finite state|workflow|ablauf|zustandsautomat)/.test(t)) candidates.push('gitbranch', 'workflow', 'blocks');
  if (/(echtzeit|real-time|realtime|ereignis|event|latency|instant|sofort)/.test(t)) candidates.push('zap', 'radar', 'gauge');
  if (/(role|rolle|access|zugriff|permission|admin|parent|eltern)/.test(t)) candidates.push('lock', 'fingerprint', 'shield');
  if (/(skalier|scalab|mehrstation|multi-station|station|network|netzwerk|node)/.test(t)) candidates.push('network', 'globe', 'blocks');
  if (/(modular|architektur|architecture|schicht|layer)/.test(t)) candidates.push('layers', 'blocks', 'box');
  if (/(rssi|entfernung|distance)/.test(t)) candidates.push('radio', 'radar', 'bluetooth');
  if (/(activat|power|schaltet|einschalt|off)/.test(t)) candidates.push('power', 'zap', 'gauge');
  if (/(safety|sicherheit|prevent|vermeid)/.test(t)) candidates.push('shield', 'bell', 'zap');
  if (/(contactless|kontaktlos|paperless|papierlos|scan)/.test(t)) candidates.push('nfc', 'wifi', 'fingerprint');
  if (/(cloud|database|datenbank|nosql|retriev|sync)/.test(t)) candidates.push('cloud', 'database', 'network');
  if (/(location|radius|area|bereich|standort|out of)/.test(t)) candidates.push('mappin', 'compass', 'globe');
  if (/(app|mobile|visualiz|dashboard)/.test(t)) candidates.push('smartphone', 'monitorsmartphone', 'monitor');
  if (/(log|confirm|rescued|gerettet|protokoll|result|ergebnis)/.test(t)) candidates.push('check', 'terminal', 'target');
  if (/(program|code|software|webapp)/.test(t)) candidates.push('terminal', 'code2', 'blocks');
  if (/(hardware|edge|embedded)/.test(t)) candidates.push('cpu', 'circuitboard', 'box');
  if (/(hospital|gesundheit|health|indoor)/.test(t)) candidates.push('compass', 'mappin', 'shield');

  const chosen =
    candidates.find((k) => !used.has(k)) ||
    BENTO_FALLBACK_KEYS.find((k) => !used.has(k)) ||
    'sparkles';
  used.add(chosen);

  const Icon = BENTO_ICON_MAP[chosen] || Sparkles;
  return <Icon className={className} strokeWidth={1.85} />;
}

function pickStepIcon(text: string, className = 'w-4 h-4'): React.ReactNode {
  const t = text.toLowerCase();
  if (/(finanz|financial|payment|zahlung|preis|cost|kosten|billing)/.test(t)) return <Wallet className={className} strokeWidth={1.9} />;
  if (/(plattform|cross-platform|desktop|mobile|webzugang|multi-platform)/.test(t)) return <MonitorSmartphone className={className} strokeWidth={1.9} />;
  if (/(fsm|state machine|finite state|workflow|ablauf|zustandsautomat)/.test(t)) return <GitBranch className={className} strokeWidth={1.9} />;
  if (/(echtzeit|real-time|realtime|ereignis|event|latency|instant|sofort)/.test(t)) return <Zap className={className} strokeWidth={1.9} />;
  if (/(skalier|scalab|mehrstation|multi-station|station|network|netzwerk|node)/.test(t)) return <Network className={className} strokeWidth={1.9} />;
  if (/(modular|architektur|architecture|schicht|layer)/.test(t)) return <Layers className={className} strokeWidth={1.9} />;
  if (/(rssi|entfernung|distance|ble|bluetooth)/.test(t)) return <Radio className={className} strokeWidth={1.9} />;
  if (/(activat|power|schaltet|einschalt)/.test(t)) return <Power className={className} strokeWidth={1.9} />;
  if (/(camera|image|detect|bewegung|erkenn|vision)/.test(t)) return <ScanEye className={className} strokeWidth={1.9} />;
  if (/(ecg|signal|ekg|lead|acquisition|sensor|imu|fall)/.test(t)) return <Activity className={className} strokeWidth={1.9} />;
  if (/(ai|classif|feature|preprocess|model|merkmals|ki-)/.test(t)) return <Sparkles className={className} strokeWidth={1.9} />;
  if (/(wireless|transfer|http|wifi|wi-fi|übertrag|rfid|contactless|kontaktlos)/.test(t)) return <Wifi className={className} strokeWidth={1.9} />;
  if (/(firebase|cloud|database|datenbank|retriev|sync)/.test(t)) return <Cloud className={className} strokeWidth={1.9} />;
  if (/(gps|location|radius|map|area|bereich|standort|out of)/.test(t)) return <MapPin className={className} strokeWidth={1.9} />;
  if (/(alert|notification|warn|alarm|benachrichtig|safety|window|fenster)/.test(t)) return <BellRing className={className} strokeWidth={1.9} />;
  if (/(app|ios|swift|visualiz|dashboard|transport|check-in)/.test(t)) return <Smartphone className={className} strokeWidth={1.9} />;
  if (/(log|confirm|rescued|gerettet|protokoll|result|ergebnis)/.test(t)) return <CheckCircle2 className={className} strokeWidth={1.9} />;
  if (/(pcb|hardware|raspberry|esp32|arduino|edge|embedded)/.test(t)) return <Cpu className={className} strokeWidth={1.9} />;
  return <ShieldCheck className={className} strokeWidth={1.9} />;
}

type BentoTone = 'accent' | 'contrast' | 'grey' | 'dark';
interface BentoSlot {
  col: 2 | 3 | 4 | 6;
  row: 1 | 2;
  tone: BentoTone;
  /** Render ONLY ONE icon per tile: either crisp top-left ('badge') or oversized faded watermark ('watermark') */
  iconStyle: 'badge' | 'watermark';
}

/**
 * Editorial 6-column Bento layout mixing vertical (row-span-2),
 * horizontal (col-span-4/6), and square-ish tiles with ZERO orphan gaps.
 */
function getBentoSlots(count: number): BentoSlot[] {
  const presets: Record<number, BentoSlot[]> = {
    1: [{ col: 6, row: 1, tone: 'contrast', iconStyle: 'watermark' }],
    2: [
      { col: 4, row: 1, tone: 'accent', iconStyle: 'watermark' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
    ],
    3: [
      { col: 4, row: 2, tone: 'contrast', iconStyle: 'watermark' },
      { col: 2, row: 1, tone: 'accent', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
    ],
    4: [
      { col: 4, row: 1, tone: 'accent', iconStyle: 'watermark' },
      { col: 2, row: 2, tone: 'contrast', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'watermark' },
    ],
    5: [
      { col: 4, row: 1, tone: 'contrast', iconStyle: 'watermark' },
      { col: 2, row: 2, tone: 'accent', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'watermark' },
      { col: 6, row: 1, tone: 'grey', iconStyle: 'watermark' },
    ],
    6: [
      { col: 4, row: 1, tone: 'accent', iconStyle: 'watermark' },
      { col: 2, row: 2, tone: 'contrast', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'badge' },
      { col: 3, row: 1, tone: 'dark', iconStyle: 'watermark' },
      { col: 3, row: 1, tone: 'grey', iconStyle: 'watermark' },
    ],
    7: [
      { col: 4, row: 1, tone: 'contrast', iconStyle: 'watermark' },
      { col: 2, row: 2, tone: 'accent', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'watermark' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'accent', iconStyle: 'watermark' },
    ],
    8: [
      { col: 4, row: 1, tone: 'contrast', iconStyle: 'watermark' },
      { col: 2, row: 2, tone: 'accent', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 2, row: 1, tone: 'dark', iconStyle: 'watermark' },
      { col: 3, row: 2, tone: 'dark', iconStyle: 'watermark' },
      { col: 3, row: 1, tone: 'grey', iconStyle: 'badge' },
      { col: 3, row: 1, tone: 'contrast', iconStyle: 'watermark' },
      { col: 6, row: 1, tone: 'accent', iconStyle: 'watermark' },
    ],
  };

  if (presets[count]) return presets[count];

  const tones: BentoTone[] = ['contrast', 'accent', 'grey', 'dark'];
  const slots: BentoSlot[] = [];
  let rem = count;
  let idx = 0;
  while (rem > 0) {
    if (rem === 1) {
      slots.push({ col: 6, row: 1, tone: tones[idx % 4], iconStyle: 'watermark' });
      rem -= 1;
    } else if (rem === 3) {
      slots.push(
        { col: 2, row: 1, tone: 'grey', iconStyle: 'badge' },
        { col: 2, row: 1, tone: 'dark', iconStyle: 'badge' },
        { col: 2, row: 1, tone: 'accent', iconStyle: 'watermark' }
      );
      rem -= 3;
    } else {
      const flip = (idx / 2) % 2 === 1;
      slots.push(
        { col: flip ? 2 : 4, row: 1, tone: tones[idx % 4], iconStyle: flip ? 'badge' : 'watermark' },
        { col: flip ? 4 : 2, row: 1, tone: tones[(idx + 1) % 4], iconStyle: flip ? 'watermark' : 'badge' }
      );
      rem -= 2;
    }
    idx += 2;
  }
  return slots;
}

function getBentoToneStyle(tone: BentoTone, isLight: boolean): {
  bg: string;
  border: string;
  text: string;
  muted: string;
  icon: string;
  watermarkOp: number;
} {
  if (isLight) {
    switch (tone) {
      case 'accent':
        return { bg: '#12c244', border: '#12c244', text: '#060d07', muted: 'rgba(6,13,7,0.8)', icon: '#060d07', watermarkOp: 0.14 };
      case 'contrast':
        return { bg: '#0e1410', border: '#0e1410', text: '#f5f7f5', muted: 'rgba(245,247,245,0.82)', icon: '#22f05a', watermarkOp: 0.15 };
      case 'grey':
        return { bg: '#e8ede9', border: 'rgba(11,17,12,0.08)', text: '#0b110c', muted: 'rgba(11,17,12,0.72)', icon: '#0e7c2d', watermarkOp: 0.11 };
      default:
        return { bg: '#ffffff', border: 'rgba(11,17,12,0.1)', text: '#0b110c', muted: 'rgba(11,17,12,0.72)', icon: '#12a33a', watermarkOp: 0.1 };
    }
  }
  switch (tone) {
    case 'accent':
      return { bg: '#0e5f27', border: 'rgba(34,240,90,0.32)', text: '#f5f7f5', muted: 'rgba(245,247,245,0.84)', icon: '#7dff9c', watermarkOp: 0.15 };
    case 'contrast':
      return { bg: '#f2f5f2', border: '#f2f5f2', text: '#0b110c', muted: 'rgba(11,17,12,0.78)', icon: '#095d22', watermarkOp: 0.12 };
    case 'grey':
      return { bg: '#1b221c', border: 'rgba(255,255,255,0.1)', text: '#edf2ee', muted: 'rgba(237,242,238,0.74)', icon: '#5ef283', watermarkOp: 0.1 };
    default:
      return { bg: '#0c110d', border: 'rgba(255,255,255,0.1)', text: '#edf2ee', muted: 'rgba(237,242,238,0.76)', icon: '#22f05a', watermarkOp: 0.1 };
  }
}

function bentoColClass(col: 2 | 3 | 4 | 6, row: 1 | 2): string {
  const c = col === 6 ? 'sm:col-span-6' : col === 4 ? 'sm:col-span-4' : col === 3 ? 'sm:col-span-3' : 'sm:col-span-2';
  const r = row === 2 ? 'sm:row-span-2' : 'sm:row-span-1';
  return `${c} ${r}`;
}

function isWorkflowHeading(text: string): boolean {
  return /(how it works|workflow|wie es funktioniert|arbeitsablauf)/i.test(text);
}

function pickTechIcon(name: string): React.ReactNode {
  const n = name.toLowerCase();
  if (n.includes('camera')) return <Camera className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('image') || n.includes('vision')) return <ScanEye className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('gps') || n.includes('geo') || n.includes('map')) return <MapPin className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('alert') || n.includes('notify') || n.includes('alarm')) return <BellRing className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('window') || n.includes('vent')) return <Wind className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('bluetooth') || n.includes('hc-05')) return <Bluetooth className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('ble') || n.includes('rssi')) return <Radio className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('firebase') || n.includes('cloud') || n.includes('dataset') || n.includes('ptb')) return <Database className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('oled') || n.includes('lvgl') || n.includes('gui')) return <Monitor className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('audio') || n.includes('i2s')) return <Volume2 className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('imu') || n.includes('fall')) return <Gauge className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('wi-fi') || n.includes('http') || n.includes('sync')) return <Wifi className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('ads1293') || n.includes('dsp') || n.includes('fdm')) return <Activity className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('knn') || n.includes('svm') || n.includes('state machine')) return <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />;
  if (n.includes('auth')) return <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />;
  return <Cpu className="w-3.5 h-3.5" strokeWidth={2} />;
}

/**
 * Highlights key metrics, hardware chips, and award phrases inside prose
 * so dense case-study text scans effortlessly at a glance.
 */
const HIGHLIGHT_RE =
  /(≥90%|>90%|~4\s*(?:meters|Meter)|\bADS1293\b|Raspberry Pi CM5|Raspberry Pi 4|Raspberry Pi|Arduino Pro Mini|\bESP32\b|RFID RC522|\bRFID\b|\bFirebase\b|\bBLE RSSI\b|\bBLE\b|\bLVGL\b|\bI2S DAC\b|\bNFC\b|GPS-Benachrichtigungen|GPS notifications|\bGPS\b|\bIMU\b|Image Processing|Bildverarbeitung|automatischen Sicherheitsmaßnahmen|automatic safety actions|Myocardial Infarction \(MI\)|Myocardial Infarction|Herzinfarkt|single-lead ECG|Einkanal-EKG|\bAI-based\b|\bKI-basiert\b|\breal-time\b|\bEchtzeit\b|indoor navigation|Indoor-Navigation|RRR AWARD Thailand 2016|Junior Inventor VEC Thailand|PTB Diagnostic ECG Database|Fourier Decomposition Method \(FDM\)|kNN,\s*SVM)/gi;

function highlightText(text: string, headline = false): React.ReactNode {
  const parts = text.split(HIGHLIGHT_RE);
  return parts.map((part, i) => {
    if (!part) return null;
    if (HIGHLIGHT_RE.test(part)) {
      HIGHLIGHT_RE.lastIndex = 0;
      const isMetric = /[≥>~%]|award|inventor/i.test(part);
      return (
        <span
          key={i}
          className={
            isMetric
              ? 'font-bold px-1.5 py-[1px] rounded-md'
              : headline
                ? 'font-black italic'
                : 'font-semibold'
          }
          style={
            isMetric
              ? {
                backgroundColor: 'rgba(var(--accent-rgb), 0.18)',
                color: 'var(--accent)',
              }
              : headline
                ? { color: 'var(--accent)' }
                : { color: 'var(--ink)' }
          }
        >
          {part}
        </span>
      );
    }
    HIGHLIGHT_RE.lastIndex = 0;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

/* ==========================================================================
   Smart headline splitter for workflow steps & dense paragraphs
   ========================================================================== */
function splitStepCopy(raw: string): { title: string; body: string; summary: string } {
  const colonIdx = raw.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 64) {
    const title = raw.slice(0, colonIdx).trim();
    const body = raw.slice(colonIdx + 1).trim();
    const summary = body.length > 96 ? `${body.slice(0, 96).replace(/\s+\S*$/, '')}…` : body;
    return { title, body, summary };
  }
  const firstDot = raw.indexOf('. ');
  if (firstDot > 10 && firstDot <= 68) {
    const title = raw.slice(0, firstDot).trim();
    const body = raw.slice(firstDot + 2).trim() || raw;
    const summary = body.length > 96 ? `${body.slice(0, 96).replace(/\s+\S*$/, '')}…` : body;
    return { title, body, summary };
  }
  const words = raw.split(/\s+/);
  const title = words.length > 4 ? words.slice(0, 4).join(' ') : raw;
  const body = raw;
  const summary = raw.length > 96 ? `${raw.slice(0, 96).replace(/\s+\S*$/, '')}…` : raw;
  return { title, body, summary };
}

function pickSectionHeadingIcon(title: string): React.ReactNode {
  const t = title.toLowerCase();
  if (/(objective|ziel)/.test(t)) return <Target className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(system design|systemdesign|architektur|architecture)/.test(t)) return <CircuitBoard className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(ai model|ki-modell|training)/.test(t)) return <BrainCircuit className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(how it works|workflow|wie es funktioniert|arbeitsablauf)/.test(t)) return <Workflow className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(result|ergebnis)/.test(t)) return <CheckCircle2 className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(achievement|auszeichnung|award|preis)/.test(t)) return <Award className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(technical highlight|technische highlight)/.test(t)) return <Cpu className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(highlight|merkmale|feature)/.test(t)) return <Sparkles className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  if (/(potential|potenzial|application|anwendung)/.test(t)) return <Rocket className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
  return <Layers className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />;
}

/* ==========================================================================
   StickyModalHeading — Frosted gradient veil appears ONLY when pinned at top
   (transparent while resting in flow so there is zero color seam on the card)
   ========================================================================== */
function StickyModalHeading({
  isLight,
  className = '',
  children,
}: {
  isLight: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let scrollParent: HTMLElement | null = el.parentElement;
    while (scrollParent) {
      const style = window.getComputedStyle(scrollParent);
      if (/(auto|scroll)/.test(style.overflowY)) break;
      scrollParent = scrollParent.parentElement;
    }
    if (!scrollParent) return;

    let raf = 0;
    const check = () => {
      const parentRect = scrollParent!.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const pinned = scrollParent!.scrollTop > 4 && elRect.top <= parentRect.top + 4;
      setStuck(pinned);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        check();
      });
    };

    check();
    scrollParent.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      scrollParent!.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const veilStyle: React.CSSProperties = {
    background: isLight
      ? 'linear-gradient(to bottom, rgba(250,252,250,0.92) 0%, rgba(248,251,248,0.72) 60%, rgba(248,251,248,0) 100%)'
      : 'linear-gradient(to bottom, rgba(10,14,11,0.92) 0%, rgba(10,14,11,0.72) 60%, rgba(10,14,11,0) 100%)',
    backdropFilter: 'blur(16px) saturate(112%)',
    WebkitBackdropFilter: 'blur(16px) saturate(112%)',
    maskImage: 'linear-gradient(to bottom, #000 66%, transparent 100%)',
    WebkitMaskImage: 'linear-gradient(to bottom, #000 66%, transparent 100%)',
    opacity: stuck ? 1 : 0,
    transition: 'opacity 0.22s ease',
  };

  return (
    <div
      ref={ref}
      data-modal-stagger
      className={`sticky -top-4 sm:-top-5 lg:-top-6 z-20 -mx-4 sm:-mx-5 lg:-mx-6 px-4 sm:px-5 lg:px-6 pb-8 -mb-4 ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={veilStyle} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ==========================================================================
   Interactive Workflow Section (NO corner numbers, self-drawing spine,
   smooth accordion expand/collapse, Expand-All toggle)
   ========================================================================== */
function WorkflowSection({
  heading,
  items,
  keyPrefix,
  isLight,
  language,
}: {
  heading: string;
  items: string[];
  keyPrefix: string;
  isLight: boolean;
  language: string;
}) {
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set([0]));
  const sectionRef = useRef<HTMLDivElement>(null);

  const allOpen = openSet.size === items.length;

  const toggleItem = (idx: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) setOpenSet(new Set());
    else setOpenSet(new Set(items.map((_, i) => i)));
  };

  // Smooth staggered reveal + self-drawing vertical spine
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ delay: 0.14 });
    const lines = root.querySelectorAll<HTMLElement>('[data-wf-line]');
    if (lines.length) {
      tl.fromTo(
        lines,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.42, stagger: 0.08, ease: 'power3.out' },
        0.08
      );
    }
    const rows = root.querySelectorAll<HTMLElement>('[data-wf-row]');
    if (rows.length) {
      tl.fromTo(
        rows,
        { opacity: 0, x: -12, y: 8 },
        { opacity: 1, x: 0, y: 0, duration: 0.42, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity' },
        0.06
      );
    }
    return () => {
      tl.kill();
    };
  }, [keyPrefix]);

  return (
    <div ref={sectionRef} className="mt-4 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
      <StickyModalHeading isLight={isLight} className="pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {pickSectionHeadingIcon(heading)}
            <h3 className="font-display italic text-[22px] sm:text-[25px] font-black uppercase tracking-tight m-0 accent-text">
              {heading}
            </h3>
          </div>
          {items.length > 1 && (
            <button
              type="button"
              onClick={toggleAll}
              className="btn-tactile px-2.5 py-1 rounded-md border font-mono-tech text-[9.5px] font-semibold uppercase tracking-[0.14em] cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-muted)',
                backgroundColor: isLight ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.06)',
              }}
            >
              {allOpen
                ? language === 'de' ? 'Einklappen' : 'Collapse all'
                : language === 'de' ? 'Alle öffnen' : 'Expand all'}
            </button>
          )}
        </div>
      </StickyModalHeading>

      <div className="relative space-y-2">
        {items.map((raw, idx) => {
          const { title, body, summary } = splitStepCopy(raw);
          const isOpen = openSet.has(idx);
          const isLongBody = body.length > 98;
          const isLast = idx === items.length - 1;

          return (
            <div key={idx} data-wf-row className="grid grid-cols-[32px_1fr] gap-2.5 items-stretch group">
              {/* Column 1: Animated circular SVG node + per-row connector (NONE on last item!) */}
              <div className="relative z-10 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-label={title}
                  className="mt-2 w-8 h-8 shrink-0 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer hover:scale-110 relative z-10"
                  style={{
                    backgroundColor: isOpen
                      ? 'var(--accent)'
                      : isLight ? '#f4f8f5' : '#0a100c',
                    borderColor: isOpen ? 'var(--accent)' : 'var(--accent-border)',
                    color: isOpen ? 'var(--accent-ink)' : 'var(--accent)',
                    boxShadow: isOpen
                      ? '0 0 14px rgba(var(--accent-rgb), 0.38)'
                      : 'none',
                  }}
                >
                  <SvgStrokeSwap iconKey={`${keyPrefix}-${idx}-${isOpen ? 'o' : 'c'}`} duration={0.5}>
                    {pickStepIcon(raw)}
                  </SvgStrokeSwap>
                </button>
                {!isLast && (
                  <span
                    data-wf-line
                    aria-hidden="true"
                    className="flex-1 w-[2px] mt-0.5 -mb-[16px] rounded-full origin-top pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(var(--accent-rgb), 0.7) 0%, rgba(var(--accent-rgb), 0.24) 100%)',
                    }}
                  />
                )}
              </div>

              {/* Column 2: Clean compact Bento step row — minimal radius, no corner number */}
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                className="w-full text-left rounded-xl border px-3.5 py-2.5 transition-all duration-250 cursor-pointer"
                style={{
                  borderColor: isOpen ? 'var(--accent-border)' : 'var(--border)',
                  backgroundColor: isOpen
                    ? isLight ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.055)'
                    : isLight ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className="font-display italic text-[17.5px] sm:text-[19px] font-bold tracking-tight leading-snug"
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                      }`}
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--ink-muted)' }}
                  />
                </div>

                {!isOpen && isLongBody && (
                  <p className="text-[12.5px] leading-snug m-0 mt-1 line-clamp-1" style={{ color: 'var(--ink-muted)' }}>
                    {summary}
                  </p>
                )}

                <div
                  className="grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen || !isLongBody ? '1fr' : '0fr',
                    opacity: isOpen || !isLongBody ? 1 : 0,
                    marginTop: isOpen || !isLongBody ? '0.35rem' : '0',
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="text-[13.5px] leading-[1.58] m-0" style={{ color: 'var(--ink-secondary)' }}>
                      {highlightText(body)}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   ExpandableProseCard — Frameless editorial paragraph with silky GSAP height
   + soft fade-veil reveal on "Read more" and smooth fade-collapse on "Show less".
   ========================================================================== */
function ExpandableProseCard({
  text,
  language,
}: {
  text: string;
  isLight: boolean;
  language: string;
}) {
  const isLong = text.length > 380;
  const [expanded, setExpanded] = useState(!isLong);
  const clipRef = useRef<HTMLDivElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const didMountRef = useRef(false);

  const COLLAPSED_H = 68; // ~3 clean lines at 13.5-14px * 1.64

  // Sync collapsed height cleanly on initial mount
  useEffect(() => {
    if (!isLong || !clipRef.current) return;
    gsap.set(clipRef.current, { height: COLLAPSED_H });
  }, [isLong]);

  // Smooth GSAP expand / collapse glide whenever user toggles Read more / Show less
  useEffect(() => {
    if (!isLong) return;
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const clip = clipRef.current;
    const p = pRef.current;
    if (!clip || !p) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      clip.style.height = expanded ? 'auto' : `${COLLAPSED_H}px`;
      return;
    }

    gsap.killTweensOf([clip, p]);

    if (expanded) {
      const targetH = p.scrollHeight;
      gsap.to(clip, {
        height: targetH,
        duration: 0.5,
        ease: 'expo.out',
        onComplete: () => {
          clip.style.height = 'auto';
        },
      });
      gsap.fromTo(
        p,
        { opacity: 0.68, y: -5 },
        { opacity: 1, y: 0, duration: 0.44, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    } else {
      const curH = clip.getBoundingClientRect().height;
      gsap.set(clip, { height: curH });
      gsap.to(clip, {
        height: COLLAPSED_H,
        duration: 0.38,
        ease: 'power3.inOut',
      });
      gsap.fromTo(
        p,
        { opacity: 1 },
        { opacity: 0.82, duration: 0.24, ease: 'power2.out', onComplete: () => { gsap.set(p, { opacity: 1 }); } }
      );
    }
  }, [expanded, isLong]);

  const maskCollapsed = isLong && !expanded;

  return (
    <div data-modal-stagger className="mb-3">
      <div
        ref={clipRef}
        className="relative transition-[mask-image,-webkit-mask-image] duration-300"
        style={{
          overflow: isLong ? 'hidden' : 'visible',
          maskImage: maskCollapsed
            ? 'linear-gradient(to bottom, #000 52%, transparent 100%)'
            : 'none',
          WebkitMaskImage: maskCollapsed
            ? 'linear-gradient(to bottom, #000 52%, transparent 100%)'
            : 'none',
        }}
      >
        <p
          ref={pRef}
          className="text-[13.5px] sm:text-[14px] leading-[1.64] m-0"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {highlightText(text)}
        </p>
      </div>

      {isLong && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((p) => !p)}
          className="btn-tactile mt-1.5 inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.14em] accent-text cursor-pointer"
        >
          <span>
            {expanded
              ? language === 'de' ? 'Weniger anzeigen' : 'Show less'
              : language === 'de' ? 'Mehr lesen' : 'Read more'}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </div>
  );
}

const BENTO_TERM_RE =
  /(\b(?:RFID|Firebase|NoSQL|React WebApp|React|Python|Raspberry Pi|BLE RSSI|BLE|FSM|Finite State Machine|LVGL|I2S DAC|NFC|GPS|HTTP|Wi-Fi|OLED|ESP32|Arduino|AI|KI|ECG|EKG|Real-time|Echtzeit|Contactless|Kontaktlos|paperless|papierlos|Desktop & Mobile|Admin \/ Parent|Admin \/ Elternteil|Smart Hospitals?|Indoor-IoT|Edge|Modular|Modulare|Scalable|Skalierbare|1st Place|2nd Place|RRR AWARD|Junior Inventor)\b|~?\d+(?:\.\d+)?%)/gi;

/**
 * Renders expressive mixed typography + inline solid marker highlights
 * whose contrast always harmonizes with the parent Bento tile's tone.
 */
function renderBentoCopy(
  text: string,
  tone: BentoTone,
  isLight: boolean,
  idx: number
): React.ReactNode {
  const parts = text.split(BENTO_TERM_RE);

  const chipStyle = (): React.CSSProperties => {
    if (isLight) {
      if (tone === 'accent') return { backgroundColor: '#0b110c', color: '#22f05a' };
      if (tone === 'contrast') return { backgroundColor: '#12c244', color: '#060d07' };
      return { backgroundColor: '#12c244', color: '#060d07' };
    }
    if (tone === 'contrast') return { backgroundColor: '#0e5f27', color: '#f5f7f5' };
    if (tone === 'accent') return { backgroundColor: '#f5f7f5', color: '#095d22' };
    return idx % 2 === 0
      ? { backgroundColor: '#f5f7f5', color: '#0b110c' }
      : { backgroundColor: '#0e5f27', color: '#f5f7f5' };
  };

  const italicMode = idx % 3 === 1;
  return parts.map((part, pIdx) => {
    if (!part) return null;
    BENTO_TERM_RE.lastIndex = 0;
    if (BENTO_TERM_RE.test(part)) {
      BENTO_TERM_RE.lastIndex = 0;
      const useChip = pIdx <= 3 && (tone === 'contrast' || tone === 'accent' || idx % 2 === 0);
      if (useChip) {
        return (
          <span
            key={pIdx}
            className={`inline-block px-1.5 py-[1px] mx-[2px] font-black text-[1.16em] leading-[1.12] tracking-tight ${italicMode ? 'font-display italic uppercase' : ''
              }`}
            style={{ ...chipStyle(), transform: `rotate(${pIdx % 2 === 0 ? -0.9 : 0.7}deg)` }}
          >
            {part}
          </span>
        );
      }
      return (
        <strong
          key={pIdx}
          className={`font-black text-[1.16em] leading-[1.1] tracking-tight ${italicMode ? 'font-display italic' : ''
            }`}
          style={{
            color:
              tone === 'contrast'
                ? isLight ? '#22f05a' : '#095d22'
                : tone === 'accent'
                  ? isLight ? '#060d07' : '#ffffff'
                  : 'var(--accent)',
          }}
        >
          {part}
        </strong>
      );
    }
    return <React.Fragment key={pIdx}>{part}</React.Fragment>;
  });
}

const WATERMARK_TILTS = ['-rotate-12', 'rotate-6', '-rotate-6', 'rotate-12', '-rotate-[16deg]', 'rotate-[10deg]'];

function renderRichSections(blocks: RichContentBlock[], isLight: boolean, language: string) {
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const next = blocks[i + 1];

    if (block.type === 'h3' && isWorkflowHeading(block.text) && next && (next.type === 'ul' || next.type === 'ol')) {
      nodes.push(
        <WorkflowSection
          key={`wf-${i}`}
          heading={block.text}
          items={next.items}
          keyPrefix={`wf-${i}`}
          isLight={isLight}
          language={language}
        />
      );
      i++;
      continue;
    }

    if (block.type === 'h3') {
      nodes.push(
        <StickyModalHeading key={i} isLight={isLight} className="pt-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {pickSectionHeadingIcon(block.text)}
            <h3 className="font-display italic text-[22px] sm:text-[25px] font-black uppercase tracking-tight m-0 accent-text">
              {block.text}
            </h3>
          </div>
        </StickyModalHeading>
      );
    } else if (block.type === 'p') {
      nodes.push(
        <ExpandableProseCard
          key={i}
          text={block.text}
          isLight={isLight}
          language={language}
        />
      );
    } else if (block.type === 'ul' || block.type === 'ol') {
      const slots = getBentoSlots(block.items.length);
      const usedIcons = new Set<string>();
      nodes.push(
        <div
          key={i}
          className="grid grid-cols-1 sm:grid-cols-6 sm:grid-flow-dense gap-2.5 mb-4"
        >
          {block.items.map((item, idx) => {
            const slot = slots[idx] ?? { col: 3 as const, row: 1 as const, tone: 'grey' as const, iconStyle: 'badge' as const };
            const toneStyle = getBentoToneStyle(slot.tone, isLight);
            const isTall = slot.row === 2;
            const isWide = slot.col >= 4;
            const isFeatured = isTall || isWide;
            const colonIdx = item.indexOf(':');
            const hasLabel = colonIdx > 0 && colonIdx <= 42;
            const tilt = WATERMARK_TILTS[(idx + i) % WATERMARK_TILTS.length];
            const useDisplayFont = isFeatured && idx % 2 === 0;
            const useLightBody = !isFeatured && idx % 2 === 1;
            const iconClass =
              slot.iconStyle === 'watermark'
                ? isTall ? 'w-36 h-36' : isWide ? 'w-32 h-32' : 'w-24 h-24'
                : isTall ? 'w-12 h-12' : 'w-9 h-9';
            const iconNode = pickUniqueBentoIcon(item, usedIcons, iconClass);

            return (
              <div
                key={idx}
                data-bento-reveal
                data-bento-idx={idx}
                className={`group relative overflow-hidden rounded-[24px] border ${bentoColClass(slot.col, slot.row)} ${isTall
                    ? 'p-4 sm:p-5 flex flex-col justify-between gap-4 min-h-[186px]'
                    : isWide
                      ? 'p-4 sm:p-5 flex flex-col justify-end gap-2 min-h-[104px]'
                      : 'p-3.5 sm:p-4 flex flex-col justify-between gap-3 min-h-[100px]'
                  }`}
                style={{
                  borderColor: toneStyle.border,
                  backgroundColor: toneStyle.bg,
                  color: toneStyle.text,
                }}
              >
                {/* SINGLE unique SVG per tile: oversized tilted watermark OR large crisp badge */}
                {slot.iconStyle === 'watermark' ? (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-4 -bottom-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${tilt} group-hover:scale-110 group-hover:rotate-0`}
                    style={{ color: toneStyle.icon, opacity: toneStyle.watermarkOp + 0.06 }}
                  >
                    {iconNode}
                  </span>
                ) : (
                  <span
                    className="relative z-10 inline-flex shrink-0 w-fit transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6"
                    style={{ color: toneStyle.icon }}
                  >
                    <SvgStrokeSwap iconKey={`li-${i}-${idx}`} duration={0.48}>
                      {iconNode}
                    </SvgStrokeSwap>
                  </span>
                )}

                <span
                  className={`relative z-10 min-w-0 ${useDisplayFont
                      ? 'font-display italic text-[24px] sm:text-[28px] font-black leading-[1.06] tracking-tight pr-14'
                      : isTall
                        ? 'text-[19px] sm:text-[22px] font-extrabold leading-[1.16] tracking-tight'
                        : isWide
                          ? 'text-[18px] sm:text-[20px] font-bold leading-[1.22] tracking-tight pr-16'
                          : useLightBody
                            ? 'text-[14.5px] sm:text-[15.5px] font-light leading-[1.35]'
                            : 'text-[15px] sm:text-[16px] font-semibold leading-[1.3]'
                    }`}
                  style={{ color: isFeatured ? toneStyle.text : toneStyle.muted }}
                >
                  {hasLabel ? (
                    <>
                      <strong
                        className={`block mb-1 ${isFeatured ? 'font-display italic text-[22px] sm:text-[24px] font-black uppercase tracking-tight' : 'font-extrabold text-[16px]'}`}
                        style={{ color: toneStyle.text }}
                      >
                        {item.slice(0, colonIdx)}
                      </strong>
                      <span className={isFeatured ? 'font-medium text-[15px] sm:text-[16.5px] opacity-92' : ''}>
                        {renderBentoCopy(item.slice(colonIdx + 1).trim(), slot.tone, isLight, idx)}
                      </span>
                    </>
                  ) : (
                    renderBentoCopy(item, slot.tone, isLight, idx)
                  )}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
  }
  return nodes;
}

/* ==========================================================================
   AutoCarousel — Seamless 5-second looping image carousel (no thumbnail spam)
   Manual Prev/Next/Dot navigation resets the 5s timer immediately!
   ========================================================================== */
function AutoCarousel({
  images,
  altPrefix,
  activeIdx,
  onChange,
  onZoom,
  paused,
  aspectClass = 'aspect-[4/3]',
  flush = false,
  prevLabel,
  nextLabel,
}: {
  images: string[];
  altPrefix: string;
  activeIdx: number;
  onChange: (nextIdx: number, dir: 1 | -1) => void;
  onZoom: () => void;
  paused: boolean;
  aspectClass?: string;
  /** Flush edge-to-edge mode for architectural Bento panes (zero extra border/radius) */
  flush?: boolean;
  prevLabel: string;
  nextLabel: string;
}) {
  const [timerSeed, setTimerSeed] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const dirRef = useRef<1 | -1>(1);

  const selectSlide = useCallback(
    (nextIdx: number, dir: 1 | -1) => {
      dirRef.current = dir;
      setTimerSeed((s) => s + 1);
      onChange(nextIdx, dir);
    },
    [onChange]
  );

  // Auto-advance every 5 seconds in a loop; resets whenever activeIdx or timerSeed changes
  useEffect(() => {
    if (paused || images.length <= 1) return;
    const id = window.setTimeout(() => {
      selectSlide((activeIdx + 1) % images.length, 1);
    }, 5000);
    return () => window.clearTimeout(id);
  }, [activeIdx, timerSeed, paused, images.length, selectSlide]);

  // Smooth directional slide transition on every image switch
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      img,
      { opacity: 0.25, scale: 1.05, x: dirRef.current * 28 },
      { opacity: 1, scale: 1, x: 0, duration: 0.54, ease: 'expo.out', clearProps: 'transform' }
    );
  }, [activeIdx, images[activeIdx]]);

  return (
    <div data-modal-stagger className={flush ? 'w-full' : 'space-y-3'}>
      <div
        className={`relative w-full ${aspectClass} ${flush ? 'border-b' : 'rounded-2xl border'
          } overflow-hidden group`}
        style={{ borderColor: flush ? 'var(--border)' : 'var(--border-strong)', backgroundColor: '#090c0a' }}
      >
        <button
          type="button"
          onClick={onZoom}
          className="w-full h-full block cursor-pointer"
          aria-label="Zoom image"
        >
          <img
            ref={imgRef}
            src={images[activeIdx]}
            alt={`${altPrefix} ${activeIdx + 1}`}
            className="w-full h-full object-cover"
          />
        </button>

        {/* Subtle bottom scrim for crisp indicator contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.68), transparent)' }}
        />

        {/* Prev / Next quick arrows (always visible on mobile, crisp on hover on desktop) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => selectSlide((activeIdx - 1 + images.length) % images.length, -1)}
              aria-label={prevLabel}
              className="btn-tactile absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/25 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-black/80"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectSlide((activeIdx + 1) % images.length, 1)}
              aria-label={nextLabel}
              className="btn-tactile absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/25 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-black/80"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom bar: Counter · 5s Animated Progress Dots · Zoom */}
        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="font-mono-tech text-[10.5px] font-semibold text-white/95 px-2.5 py-1 rounded-full bg-black/55 border border-white/15 shrink-0">
            {activeIdx + 1} / {images.length}
          </span>

          {images.length > 1 && (
            <div className="flex items-center gap-1.5 pointer-events-auto">
              {images.map((src, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => selectSlide(idx, idx >= activeIdx ? 1 : -1)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${isActive ? 'w-8 bg-white/30' : 'w-1.5 bg-white/45 hover:bg-white/75'
                      }`}
                  >
                    {isActive && !paused && (
                      <span
                        key={`${activeIdx}-${timerSeed}`}
                        className="absolute inset-0 origin-left rounded-full"
                        style={{
                          backgroundColor: 'var(--accent)',
                          animation: 'carousel-fill 5s linear forwards',
                        }}
                      />
                    )}
                    {isActive && paused && (
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onZoom}
            className="btn-tactile pointer-events-auto inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-semibold text-white px-2.5 py-1 rounded-full bg-black/55 border border-white/20 hover:bg-black/80 cursor-pointer shrink-0"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Zoom</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   ProjectViewer — Pinned Left Media Stage + Tech Stack + Scrolling Narrative
   ========================================================================== */
export function ProjectViewer() {
  const { selectedProject, setSelectedProject, language, theme, t } = useApp();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activePreview, setActivePreview] = useState(0);
  const slideDirRef = useRef<1 | -1>(1);
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);
  const closingRef = useRef(false);

  const isLight = theme === 'light';

  const smoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        setSelectedProject(null);
      },
    });
    if (cardRef.current) {
      tl.to(cardRef.current, { opacity: 0, y: 26, scale: 0.955, duration: 0.26, ease: 'power2.in' }, 0);
    }
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.26, ease: 'power2.in' }, 0);
    }
  }, [setSelectedProject]);

  // Animated transition every time the active preview image changes!
  const switchImage = useCallback((nextIdx: number) => {
    setActivePreview((prev) => {
      slideDirRef.current = nextIdx >= prev ? 1 : -1;
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    const img = stageImgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.05, x: slideDirRef.current * 24 },
      { opacity: 1, scale: 1, x: 0, duration: 0.52, ease: 'expo.out', clearProps: 'transform' }
    );
  }, [activePreview, selectedProject?.id]);

  useEffect(() => {
    if (!selectedProject) return;
    closingRef.current = false;
    setLightboxIdx(null);
    setActivePreview(0);

    const tl = gsap.timeline();
    if (backdropRef.current) {
      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'willChange' },
        0
      );
    }
    if (cardRef.current) {
      gsap.set(cardRef.current, { willChange: 'transform, opacity' });
      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: 'expo.out', clearProps: 'transform,opacity,willChange' },
        0.04
      );
      const items = cardRef.current.querySelectorAll('[data-modal-stagger]');
      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.44, stagger: 0.04, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.16
        );
      }
    }
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIdx === null) smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, lightboxIdx, smoothClose]);

  // Dynamic scroll-tracked Bento tile reveal (works on mobile outer scroll + desktop split panes)
  useEffect(() => {
    if (!selectedProject || !cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = cardRef.current;
    const outer = root.querySelector<HTMLElement>('[data-bento-scroller="outer"]');
    const leftPane = root.querySelector<HTMLElement>('[data-bento-scroller="left"]');
    const rightPane = root.querySelector<HTMLElement>('[data-bento-scroller="right"]');
    const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-bento-reveal]'));
    if (!tiles.length || !outer) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024;
      const outerRect = outer.getBoundingClientRect();
      const leftRect = leftPane ? leftPane.getBoundingClientRect() : outerRect;
      const rightRect = rightPane ? rightPane.getBoundingClientRect() : outerRect;

      for (const tile of tiles) {
        const pane = !isDesktop
          ? 'outer'
          : leftPane?.contains(tile)
            ? 'left'
            : rightPane?.contains(tile)
              ? 'right'
              : 'outer';
        const vr = pane === 'left' ? leftRect : pane === 'right' ? rightRect : outerRect;
        const viewH = Math.max(vr.height, 1);
        const r = tile.getBoundingClientRect();
        const idx = Number(tile.dataset.bentoIdx || '0');
        const stagger = (idx % 4) * 28;

        // Smooth bottom entry (staggered one by one) + smooth top exit
        const enterRange = Math.min(180, viewH * 0.34);
        const exitRange = Math.min(115, viewH * 0.22);

        const enterRaw = (vr.bottom - (r.top + stagger)) / Math.max(enterRange, 1);
        const exitRaw = (r.bottom - (vr.top + 8)) / Math.max(exitRange, 1);

        const pEnter = Math.max(0, Math.min(1, enterRaw));
        const pExit = Math.max(0, Math.min(1, exitRaw));

        const p = Math.min(pEnter, pExit);
        const e = 1 - Math.pow(1 - p, 3);
        const dir = pExit < pEnter ? -1 : 1;

        tile.style.setProperty('--bento-op', e.toFixed(3));
        tile.style.setProperty('--bento-ty', `${((1 - e) * dir * 24).toFixed(1)}px`);
        tile.style.setProperty('--bento-sc', (0.91 + 0.09 * e).toFixed(3));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const scrollers = [outer, leftPane, rightPane].filter((el): el is HTMLElement => Boolean(el));
    for (const sc of scrollers) {
      sc.addEventListener('scroll', schedule, { passive: true });
    }
    window.addEventListener('resize', schedule, { passive: true });

    update();
    const t1 = window.setTimeout(update, 180);
    const t2 = window.setTimeout(update, 560);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      for (const sc of scrollers) {
        sc.removeEventListener('scroll', schedule);
      }
      window.removeEventListener('resize', schedule);
    };
  }, [selectedProject?.id, language]);

  if (!selectedProject) return null;

  const gallery = [selectedProject.image, ...(selectedProject.extraImages || [])];
  const stackSpec = PROJECT_TECH_STACK[selectedProject.id];

  return (
    <>
      <div
        ref={backdropRef}
        onClick={smoothClose}
        className="fixed inset-0 z-[81]"
        style={overlayBackdropStyle(isLight)}
      />
      <div className="fixed inset-0 z-[82] flex items-center justify-center p-3 sm:p-6 lg:p-8 pointer-events-none">
        <div
          ref={cardRef}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label={selectedProject.title}
          className="pointer-events-auto w-full max-w-[1260px] max-h-[90vh] lg:h-[88vh] lg:max-h-[820px] rounded-[22px] overflow-hidden flex flex-col border"
          style={{
            background: isLight
              ? 'linear-gradient(145deg, rgba(255,255,255,0.94) 0%, rgba(246,249,246,0.9) 100%)'
              : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(10,14,11,0.78) 40%, rgba(6,9,7,0.88) 100%)',
            backdropFilter: isLight
              ? 'blur(var(--lg-blur, 28px)) saturate(108%) brightness(1.04)'
              : 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
            WebkitBackdropFilter: isLight
              ? 'blur(var(--lg-blur, 28px)) saturate(108%) brightness(1.04)'
              : 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
            borderColor: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)',
            boxShadow: isLight
              ? '0 2px 18px rgba(0,0,0,0.14), 0 32px 80px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.98)'
              : '0 2px 18px rgba(0,0,0,0.42), 0 36px 90px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.24)',
          }}
        >
          {/* Compact Architectural Header */}
          <div
            className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 border-b shrink-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <div data-modal-stagger className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                {stackSpec?.shortTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded font-mono-tech text-[9.5px] font-semibold uppercase tracking-wider border"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
                <span className="font-mono-tech text-[10px] ml-1" style={{ color: 'var(--ink-muted)' }}>
                  {selectedProject.category}
                </span>
              </div>
              <h2 className="font-display italic text-[20px] sm:text-3xl font-black uppercase m-0 leading-[1.08] break-words">
                {selectedProject.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono-tech text-[11px] font-bold uppercase tracking-wider transition-transform duration-200 hover:scale-[1.03]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.5} />
                </a>
              )}
              <button
                type="button"
                onClick={smoothClose}
                aria-label={t.modal.close}
                className="btn-close-x w-10 h-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* ZERO-WASTE BENTO GRID: Flush Media + Frameless Stack | Editorial Headline + Compact Workflow */}
          <div
            data-lenis-prevent
            data-bento-scroller="outer"
            className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden"
          >
            {/* LEFT BENTO PANE — Flush Edge-to-Edge Carousel + Zero-Box Tech Stack Grid */}
            <div
              data-lenis-prevent
              data-bento-scroller="left"
              className="lg:col-span-5 flex flex-col lg:border-r lg:overflow-y-auto overscroll-contain"
              style={{ borderColor: 'var(--border)' }}
            >
              <AutoCarousel
                images={gallery}
                altPrefix={selectedProject.title}
                activeIdx={activePreview}
                onChange={(idx) => switchImage(idx)}
                onZoom={() => setLightboxIdx(activePreview)}
                paused={lightboxIdx !== null}
                aspectClass="aspect-[4/3]"
                flush
                prevLabel={t.modal.prev}
                nextLabel={t.modal.next}
              />

              {/* Frameless Architectural Bento Tech Stack — matches right-side Barlow Condensed italic heading, zero empty gap */}
              {stackSpec && (
                <div className="p-4 sm:p-5 flex flex-col justify-start gap-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 accent-text shrink-0" strokeWidth={2.2} />
                    <h3 className="font-display italic text-[22px] sm:text-[25px] font-black uppercase tracking-tight leading-none m-0 accent-text">
                      {language === 'de' ? 'Tech-Stack' : 'Tech Stack'}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3.5 gap-y-4 items-stretch">
                    {stackSpec.groups.map((group, gIdx) => {
                      const spanWide = stackSpec.groups.length === 3 && gIdx === 0;
                      const tones: BentoTone[] = ['contrast', 'accent', 'grey', 'dark'];
                      const usedGroupIcons = new Set<string>();
                      const n = group.items.length;

                      // Flush 6-col Bento packing for wide top group (vertical + horizontal + square, ZERO gaps on mobile & desktop!)
                      const getWideShape = (idx: number): { cls: string; horiz: boolean } => {
                        if (n === 1) return { cls: 'col-span-2 sm:col-span-6', horiz: true };
                        if (n === 2) return idx === 0
                          ? { cls: 'col-span-2 sm:col-span-4', horiz: true }
                          : { cls: 'col-span-2 sm:col-span-2', horiz: false };
                        if (n === 3) {
                          if (idx === 0) return { cls: 'col-span-2 sm:col-span-3 sm:row-span-2', horiz: false };
                          return { cls: 'col-span-1 sm:col-span-3 sm:row-span-1', horiz: true };
                        }
                        if (n === 4) {
                          if (idx === 0) return { cls: 'col-span-1 row-span-2 sm:col-span-2 sm:row-span-2', horiz: false };
                          if (idx === 1) return { cls: 'col-span-1 sm:col-span-4 sm:row-span-1', horiz: true };
                          return { cls: 'col-span-1 sm:col-span-2 sm:row-span-1', horiz: false };
                        }
                        if (n === 5) {
                          if (idx === 0) return { cls: 'col-span-2 sm:col-span-4 sm:row-span-1', horiz: true };
                          if (idx === 1) return { cls: 'col-span-1 row-span-2 sm:col-span-2 sm:row-span-2', horiz: false };
                          if (idx === 4) return { cls: 'col-span-2 sm:col-span-6 sm:row-span-1', horiz: true };
                          return { cls: 'col-span-1 sm:col-span-2 sm:row-span-1', horiz: false };
                        }
                        return { cls: 'col-span-1 sm:col-span-2', horiz: false };
                      };

                      // Flush 2-col Bento packing for side-by-side groups (vertical + horizontal + square, NEVER adjacent tall!)
                      const getNarrowShape = (idx: number): { cls: string; horiz: boolean } => {
                        if (n === 1) return { cls: 'col-span-2', horiz: true };
                        if (n === 2) return { cls: 'col-span-2', horiz: true };
                        if (n === 3) {
                          // Right-column group puts tall vertical on far RIGHT so it never touches left column's vertical edge
                          if (gIdx % 2 === 0 && idx === 0) return { cls: 'col-span-1 col-start-2 row-span-2', horiz: false };
                          if (idx === 0) return { cls: 'col-span-1 row-span-2', horiz: false };
                          return { cls: 'col-span-1 row-span-1', horiz: false };
                        }
                        if (n === 4) {
                          if (idx === 0 || idx === 3) return { cls: 'col-span-2 row-span-1', horiz: true };
                          return { cls: 'col-span-1 row-span-1', horiz: false };
                        }
                        if (n === 5) {
                          if (idx === 0) return { cls: 'col-span-2 row-span-1', horiz: true };
                          return { cls: 'col-span-1 row-span-1', horiz: false };
                        }
                        return { cls: 'col-span-1', horiz: false };
                      };

                      return (
                        <div
                          key={group.labelEn}
                          className={`flex flex-col gap-2 h-full ${spanWide ? 'sm:col-span-2' : ''}`}
                        >
                          <div
                            className="font-mono-tech text-[9.5px] font-semibold uppercase tracking-[0.16em] pb-1 border-b"
                            style={{ color: 'var(--ink-muted)', borderColor: 'var(--border)' }}
                          >
                            {language === 'de' ? group.labelDe : group.labelEn}
                          </div>

                          <div
                            className={`flex-1 gap-2 ${spanWide
                                ? 'grid grid-cols-2 sm:grid-cols-6 sm:grid-flow-dense auto-rows-fr'
                                : 'grid grid-cols-2 grid-flow-dense auto-rows-fr'
                              }`}
                          >
                            {group.items.map((tech, tIdx) => {
                              const tone = tones[(gIdx * 2 + tIdx) % tones.length];
                              const toneStyle = getBentoToneStyle(tone, isLight);
                              const shape = spanWide ? getWideShape(tIdx) : getNarrowShape(tIdx);
                              const isHorizontal = shape.horiz;
                              const textOnTop = !isHorizontal && (gIdx + tIdx) % 2 === 1;

                              // Clean disciplined layout: compact on mobile, generous on desktop
                              const layoutCls = isHorizontal
                                ? 'px-3 sm:px-4 py-2.5 sm:py-3.5 flex flex-row items-center gap-2.5 sm:gap-3.5 min-h-[52px] sm:min-h-[68px]'
                                : textOnTop
                                  ? 'px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 flex flex-col-reverse justify-between items-start gap-2 sm:gap-3 min-h-[76px] sm:min-h-[104px]'
                                  : 'px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 flex flex-col justify-between items-start gap-2 sm:gap-3 min-h-[76px] sm:min-h-[104px]';

                              return (
                                <div
                                  key={tech.name}
                                  data-bento-reveal
                                  data-bento-idx={gIdx * 6 + tIdx}
                                  className={`group rounded-[18px] border h-full ${shape.cls} ${layoutCls}`}
                                  style={{
                                    borderColor: toneStyle.border,
                                    backgroundColor: toneStyle.bg,
                                    color: toneStyle.text,
                                  }}
                                >
                                  {/* Authentic official brand SVG (simple-icons) or filled domain SVG — recolors & draws on hover */}
                                  {(() => {
                                    const isTallTile = shape.cls.includes('row-span-2');
                                    const iconCls = isTallTile
                                      ? 'w-11 h-11 sm:w-20 sm:h-20'
                                      : isHorizontal
                                        ? 'w-8 h-8 sm:w-12 sm:h-12'
                                        : 'w-8 h-8 sm:w-[52px] sm:h-[52px]';
                                    const isDarkSurface =
                                      tone === 'dark' || tone === 'grey' || (!isLight && tone === 'accent') || (isLight && tone === 'contrast');
                                    const brandColor = matchBrandColor(tech.name, isDarkSurface);
                                    const iconVars = {
                                      '--icon-idle': toneStyle.icon,
                                      '--brand-color': brandColor,
                                    } as React.CSSProperties;
                                    const brandSvg = TechBrandSvg({ name: tech.name, className: iconCls });
                                    if (brandSvg) {
                                      return (
                                        <span
                                          className="tech-icon-recolor inline-flex shrink-0 w-fit"
                                          style={iconVars}
                                        >
                                          {brandSvg}
                                        </span>
                                      );
                                    }
                                    return (
                                      <span
                                        className="tech-icon-recolor tech-svg-filled inline-flex shrink-0 w-fit"
                                        style={iconVars}
                                      >
                                        {pickUniqueBentoIcon(tech.name, usedGroupIcons, iconCls)}
                                      </span>
                                    );
                                  })()}

                                  {/* Unified Barlow Condensed italic: FIRST word always BIG BOLD, rest lighter italic */}
                                  <span
                                    className="break-words min-w-0 flex flex-col leading-none"
                                    style={{ color: toneStyle.text }}
                                  >
                                    {(() => {
                                      const words = tech.name.trim().split(/\s+/);
                                      if (words.length === 1) {
                                        return (
                                          <span className="font-display italic font-black uppercase text-[18px] sm:text-[24px] leading-[0.96] tracking-tight">
                                            {tech.name}
                                          </span>
                                        );
                                      }
                                      const firstWord = words[0];
                                      const restWords = words.slice(1).join(' ');
                                      return (
                                        <>
                                          <span className="font-display italic font-black uppercase text-[17px] sm:text-[23px] leading-[0.95] tracking-tight">
                                            {firstWord}
                                          </span>
                                          <span className="font-display italic font-normal uppercase text-[11.5px] sm:text-[14.5px] tracking-[0.06em] opacity-72 leading-[1.06]">
                                            {restWords}
                                          </span>
                                        </>
                                      );
                                    })()}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT BENTO PANE — Editorial Headline + Calm Prose + Compact Interactive Workflow */}
            <div
              data-lenis-prevent
              data-bento-scroller="right"
              className="lg:col-span-7 p-4 sm:p-5 lg:p-6 lg:overflow-y-auto overscroll-contain flex flex-col"
            >
              {/* Frameless Editorial Headline Lead */}
              <div data-modal-stagger className="mb-3">
                <p
                  className="text-[19px] sm:text-[22px] font-bold leading-[1.28] tracking-tight m-0"
                  style={{ color: 'var(--ink)' }}
                >
                  {highlightText(selectedProject.description, true)}
                </p>
              </div>

              {/* Structured Case-Study Content (Prose + Compact Interactive Workflow) */}
              <div className="flex-1">
                {selectedProject.richContent && renderRichSections(selectedProject.richContent, isLight, language)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxIdx !== null && (
        <FullscreenLightbox
          images={gallery}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChange={(n) => {
            setLightboxIdx(n);
            switchImage(n);
          }}
        />
      )}
    </>
  );
}

/* ==========================================================================
   AwardViewer — Matching Pinned Left Media + Independently Scrolling Details
   ========================================================================== */
export function AwardViewer() {
  const { selectedAward, setSelectedAward, theme, t } = useApp();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activePreview, setActivePreview] = useState(0);
  const slideDirRef = useRef<1 | -1>(1);
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);
  const closingRef = useRef(false);

  const isLight = theme === 'light';

  const smoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        setSelectedAward(null);
      },
    });
    if (cardRef.current) {
      tl.to(cardRef.current, { opacity: 0, y: 24, scale: 0.96, duration: 0.24, ease: 'power2.in' }, 0);
    }
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0);
    }
  }, [setSelectedAward]);

  const switchImage = useCallback((nextIdx: number) => {
    setActivePreview((prev) => {
      slideDirRef.current = nextIdx >= prev ? 1 : -1;
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    const img = stageImgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.05, x: slideDirRef.current * 24 },
      { opacity: 1, scale: 1, x: 0, duration: 0.5, ease: 'expo.out', clearProps: 'transform' }
    );
  }, [activePreview, selectedAward?.image]);

  useEffect(() => {
    if (!selectedAward) return;
    closingRef.current = false;
    setLightboxIdx(null);
    setActivePreview(0);

    const tl = gsap.timeline();
    if (backdropRef.current) {
      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'willChange' },
        0
      );
    }
    if (cardRef.current) {
      gsap.set(cardRef.current, { willChange: 'transform, opacity' });
      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'expo.out', clearProps: 'transform,opacity,willChange' },
        0.04
      );
      const items = cardRef.current.querySelectorAll('[data-modal-stagger]');
      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.14
        );
      }
    }
  }, [selectedAward]);

  useEffect(() => {
    if (!selectedAward) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIdx === null) smoothClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedAward, lightboxIdx, smoothClose]);

  if (!selectedAward) return null;

  const gallery = [selectedAward.image, ...(selectedAward.extraImages || [])];

  return (
    <>
      <div
        ref={backdropRef}
        onClick={smoothClose}
        className="fixed inset-0 z-[81]"
        style={overlayBackdropStyle(isLight)}
      />
      <div className="fixed inset-0 z-[82] flex items-center justify-center p-3 sm:p-6 pointer-events-none">
        <div
          ref={cardRef}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label={selectedAward.title}
          className="pointer-events-auto w-full max-w-[960px] max-h-[88vh] rounded-[32px] overflow-hidden flex flex-col border"
          style={{
            background: isLight
              ? 'linear-gradient(145deg, rgba(255,255,255,0.94) 0%, rgba(246,249,246,0.9) 100%)'
              : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(10,14,11,0.78) 40%, rgba(6,9,7,0.88) 100%)',
            backdropFilter: isLight
              ? 'blur(var(--lg-blur, 28px)) saturate(108%) brightness(1.04)'
              : 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
            WebkitBackdropFilter: isLight
              ? 'blur(var(--lg-blur, 28px)) saturate(108%) brightness(1.04)'
              : 'blur(var(--lg-blur, 28px)) saturate(var(--lg-sat, 108%)) brightness(var(--lg-bright, 1))',
            borderColor: isLight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)',
            boxShadow: isLight
              ? '0 2px 18px rgba(0,0,0,0.14), 0 32px 80px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.98)'
              : '0 2px 18px rgba(0,0,0,0.42), 0 36px 90px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.24)',
          }}
        >
          <div
            className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b shrink-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <div data-modal-stagger className="flex items-center gap-4">
              <div className="font-display italic font-black text-4xl sm:text-5xl accent-text leading-none pr-1">
                <OdometerNumber value={selectedAward.year} />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black m-0 leading-[1.06]">
                {selectedAward.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={smoothClose}
              aria-label={t.modal.close}
              className="btn-close-x w-10 h-10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-y-auto md:overflow-hidden"
          >
            <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-center">
              <AutoCarousel
                images={gallery}
                altPrefix={selectedAward.title}
                activeIdx={activePreview}
                onChange={(idx) => switchImage(idx)}
                onZoom={() => setLightboxIdx(activePreview)}
                paused={lightboxIdx !== null}
                aspectClass="aspect-[16/10]"
                prevLabel={t.modal.prev}
                nextLabel={t.modal.next}
              />
            </div>

            <div
              data-lenis-prevent
              className="md:col-span-5 p-6 sm:p-8 md:border-l md:overflow-y-auto overscroll-contain flex flex-col justify-center space-y-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div data-modal-stagger className="font-mono-tech text-[11px] uppercase tracking-[0.18em] accent-text">
                HIGHLIGHTS
              </div>
              <ul
                data-modal-stagger
                className="space-y-3 list-none p-0 m-0 text-[15.5px] leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {selectedAward.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {lightboxIdx !== null && (
        <FullscreenLightbox
          images={gallery}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChange={(n) => {
            setLightboxIdx(n);
            switchImage(n);
          }}
        />
      )}
    </>
  );
}
