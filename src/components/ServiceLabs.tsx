import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Play,
  Router,
  ShieldCheck,
  Terminal,
  Wifi,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFX } from '../utils/sound';

/* --------------------------------------------------------------------------
   1. IoT & Electronics Lab (clean waveform + GPIO toggles, no simulator popup)
   -------------------------------------------------------------------------- */
export function IoTServiceLab() {
  const [waveMode, setWaveMode] = useState<'ecg' | 'gas' | 'imu'>('ecg');
  const [pins, setPins] = useState<Record<string, boolean>>({
    GPIO4: true,
    GPIO21: false,
    GPIO22: true,
    GPIO16: false,
  });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let phase = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#39ff14';
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(128,128,128,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let x = 0; x < w; x++) {
        const t = (x * 0.045 + phase) % (Math.PI * 2);
        let y = h / 2;
        if (waveMode === 'ecg') {
          if (t > 0.6 && t < 0.9) y -= Math.sin(((t - 0.6) / 0.3) * Math.PI) * 7;
          else if (t > 1.35 && t < 1.5) y += 8;
          else if (t >= 1.5 && t < 1.72) y -= Math.sin(((t - 1.5) / 0.22) * Math.PI) * 32;
          else if (t >= 1.72 && t < 1.9) y += 12;
          else if (t > 2.4 && t < 3.0) y -= Math.sin(((t - 2.4) / 0.6) * Math.PI) * 11;
        } else if (waveMode === 'gas') {
          y += Math.sin(t * 1.4) * 16 + Math.sin(t * 3.1) * 5;
        } else {
          y += Math.sin(t * 2.4) * 14 * Math.cos(t * 0.5) + (pins.GPIO4 ? Math.sin(t * 7) * 4 : 0);
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase += 0.075;
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [waveMode, pins.GPIO4]);

  const togglePin = (pin: string) => {
    soundFX.playClick();
    setPins((prev) => ({ ...prev, [pin]: !prev[pin] }));
  };

  return (
    <div className="space-y-3 pt-1">
      <div className="flex flex-wrap items-center gap-1.5">
        {([
          { id: 'ecg', label: 'ADS1293 ECG' },
          { id: 'gas', label: 'Gas Sensor' },
          { id: 'imu', label: 'IMU Motion' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              soundFX.playClick();
              setWaveMode(item.id);
            }}
            className="btn-tactile px-3 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase tracking-wider border cursor-pointer"
            style={
              waveMode === item.id
                ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                : { borderColor: 'var(--border)', color: 'var(--ink-secondary)' }
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className="rounded-2xl border overflow-hidden px-2 py-1"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
      >
        <canvas ref={canvasRef} width={440} height={84} className="w-full h-[76px] block" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {Object.entries(pins).map(([pin, high]) => (
          <button
            key={pin}
            type="button"
            onClick={() => togglePin(pin)}
            className="btn-tactile flex items-center justify-between px-3 py-2 rounded-xl border font-mono-tech text-[10.5px] cursor-pointer"
            style={{
              backgroundColor: high ? 'var(--accent-soft)' : 'transparent',
              borderColor: high ? 'var(--accent-border)' : 'var(--border)',
              color: high ? 'var(--accent)' : 'var(--ink-muted)',
            }}
          >
            <span>{pin}</span>
            <span className="font-bold">{high ? 'HIGH' : 'LOW'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. Programming Lab
   -------------------------------------------------------------------------- */
const CODE_SNIPPETS = {
  python: {
    label: 'Python AI',
    code: `from scipy.stats import kurtosis\npred = svm_model.predict(extract_fdm(ecg_lead_ii))\nprint(f"CLASS={pred[0]} | ACC=91.4% | KURTOSIS=4.28")`,
    output: 'CLASS=NON-MI (NORMAL SINUS) | ACC=91.4% | KURTOSIS=4.28 [12ms]',
  },
  cpp: {
    label: 'C++ SPI',
    code: `uint32_t sample = ads1293_read_lead_ii(SPI_CS_PIN);\nble_notify(TX_CHAR, encode_packet(sample, 500));`,
    output: 'SPI OK @ 2MHz | ADS1293 DRDY=500Hz | BLE TX=24B packet sent',
  },
  swift: {
    label: 'Swift BLE',
    code: `func peripheral(_ p: CBPeripheral, didUpdateValueFor c: CBCharacteristic) {\n  ecgChart.append(decodeLeadII(c.value))\n}`,
    output: 'CoreBluetooth Connected | RSSI=-61dBm | Live ECG Plot Syncing',
  },
};

export function ProgrammingServiceLab() {
  const { setIsTerminalOpen, setActiveTab } = useApp();
  const [lang, setLang] = useState<'python' | 'cpp' | 'swift'>('python');
  const [output, setOutput] = useState<string>('');

  const runSnippet = () => {
    soundFX.playSuccess();
    setOutput(CODE_SNIPPETS[lang].output);
  };

  return (
    <div className="space-y-3 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CODE_SNIPPETS) as Array<keyof typeof CODE_SNIPPETS>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setLang(key);
                setOutput('');
              }}
              className="btn-tactile px-3 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase border cursor-pointer"
              style={
                lang === key
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                  : { borderColor: 'var(--border)', color: 'var(--ink-secondary)' }
              }
            >
              {CODE_SNIPPETS[key].label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={runSnippet}
          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}
        >
          <Play className="w-3 h-3" />
          <span>Run</span>
        </button>
      </div>

      <pre
        className="rounded-2xl border p-3.5 overflow-x-auto font-mono-tech text-[11.5px] leading-relaxed m-0"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)', color: 'var(--ink)' }}
      >
        <code>{CODE_SNIPPETS[lang].code}</code>
      </pre>

      {output && (
        <div
          className="rounded-xl px-3.5 py-2 font-mono-tech text-[11px] border"
          style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
        >
          &gt; {output}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setIsTerminalOpen(true)}
          className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[12px] font-medium cursor-pointer"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
        >
          <Terminal className="w-3.5 h-3.5 accent-text" />
          <span>Open CLI</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('Portfolio')}
          className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[12px] font-medium cursor-pointer"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
        >
          <span>View Portfolio</span>
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. IT Systems Lab
   -------------------------------------------------------------------------- */
export function ITSystemsServiceLab() {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'granted'>('idle');
  const [logs, setLogs] = useState<string[]>([
    '14:12:08 · UID:A4-91-C2 · Secure Print OK',
    '13:58:44 · UID:B8-30-7F · Lab Door Granted',
  ]);

  const tapBadge = () => {
    if (scanState === 'scanning') return;
    soundFX.playScanner();
    setScanState('scanning');
    setTimeout(() => {
      const now = new Date().toTimeString().slice(0, 8);
      const id = Math.floor(10 + Math.random() * 89);
      soundFX.playSuccess();
      setScanState('granted');
      setLogs((prev) => [`${now} · UID:C${id}-8A-F1 · Access Granted`, ...prev.slice(0, 3)]);
      setTimeout(() => setScanState('idle'), 1800);
    }, 650);
  };

  const infra = [
    { name: 'MikroTik Router', status: 'ONLINE', meta: '10.10.0.1' },
    { name: 'RFID Gateway', status: 'READY', meta: '13.56MHz' },
    { name: 'Network Switch', status: '98.9%', meta: '24P PoE' },
  ];

  return (
    <div className="space-y-3 pt-1">
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3.5"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-3">
          <CreditCard className="w-5 h-5 accent-text" />
          <div>
            <div className="font-mono-tech text-[11px] font-semibold uppercase">
              {scanState === 'idle' && 'RC522 / NFC Reader Idle'}
              {scanState === 'scanning' && 'Scanning RFID Tag...'}
              {scanState === 'granted' && 'Access Granted — Logged'}
            </div>
            <div className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
              Tap credential to verify access
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={tapBadge}
          className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-tech text-[10px] font-bold uppercase cursor-pointer"
          style={{
            backgroundColor: scanState === 'granted' ? 'var(--accent)' : 'var(--accent-soft)',
            color: scanState === 'granted' ? 'var(--accent-ink)' : 'var(--accent)',
            border: '1px solid var(--accent-border)',
          }}
        >
          {scanState === 'granted' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
          <span>{scanState === 'scanning' ? 'Reading...' : 'Tap Badge'}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {infra.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border px-3 py-2.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <div className="flex items-center justify-between gap-1">
              {item.name.includes('Router') ? (
                <Router className="w-3.5 h-3.5 accent-text shrink-0" />
              ) : (
                <Wifi className="w-3.5 h-3.5 accent-text shrink-0" />
              )}
              <span className="font-mono-tech text-[9px] font-semibold accent-text">{item.status}</span>
            </div>
            <div className="mt-1 text-[12px] font-semibold truncate">{item.name}</div>
            <div className="font-mono-tech text-[9.5px]" style={{ color: 'var(--ink-muted)' }}>
              {item.meta}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1 font-mono-tech text-[10.5px]" style={{ color: 'var(--ink-secondary)' }}>
        {logs.map((line, i) => (
          <div key={i} className="truncate opacity-90">{line}</div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. Software Tools Lab
   -------------------------------------------------------------------------- */
const TOOL_SPECS = {
  KICAD: {
    category: 'PCB & Schematic CAD',
    exp: '6+ Years',
    proficiency: 94,
    specs: ['2-Layer & SMD Layout', 'Gerber / BOM Export', 'ADS1293 Analog Front-End'],
  },
  VSCODE: {
    category: 'Primary IDE & Tooling',
    exp: '7+ Years',
    proficiency: 96,
    specs: ['PlatformIO / ESP-IDF', 'TypeScript & React', 'Python ML Pipelines'],
  },
  ADOBE: {
    category: 'Photoshop & Lightroom',
    exp: '6+ Years',
    proficiency: 90,
    specs: ['Product Hardware Retouch', 'UI Mockups & Diagrams', 'Exhibition Visuals'],
  },
  FINALCUT: {
    category: 'Video Post-Production',
    exp: '5+ Years',
    proficiency: 88,
    specs: ['Demo Reels & Case Studies', 'Audio Sync & Color', 'Event Presentations'],
  },
};

export function SoftwareToolsServiceLab() {
  const [selected, setSelected] = useState<keyof typeof TOOL_SPECS>('KICAD');
  const spec = TOOL_SPECS[selected];

  return (
    <div className="space-y-3 pt-1">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(TOOL_SPECS) as Array<keyof typeof TOOL_SPECS>).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              soundFX.playClick();
              setSelected(key);
            }}
            className="btn-tactile px-3 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase border cursor-pointer"
            style={
              selected === key
                ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                : { borderColor: 'var(--border)', color: 'var(--ink-secondary)' }
            }
          >
            {key}
          </button>
        ))}
      </div>

      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-bold">{spec.category}</div>
            <div className="font-mono-tech text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              EXP: {spec.exp}
            </div>
          </div>
          <div className="font-display text-3xl font-black italic accent-text">
            {spec.proficiency}%
          </div>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${spec.proficiency}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>
        <ul className="space-y-1.5 text-[13px] list-none p-0 m-0" style={{ color: 'var(--ink-secondary)' }}>
          {spec.specs.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
