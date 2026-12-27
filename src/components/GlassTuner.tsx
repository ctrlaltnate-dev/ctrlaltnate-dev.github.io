import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useGlassConfig, type TunableGlassConfig } from '../context/GlassConfigContext';
import { useApp } from '../context/AppContext';

interface SliderDef {
  key: keyof TunableGlassConfig;
  label: string;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
}

const SLIDERS: SliderDef[] = [
  { key: 'refraction', label: 'Refraction', min: 0, max: 1.5, step: 0.01 },
  { key: 'blurAmount', label: 'Blur Amount', min: 0, max: 1, step: 0.01 },
  { key: 'chromAberration', label: 'Chrom. Aberration', min: 0, max: 0.25, step: 0.005 },
  { key: 'edgeHighlight', label: 'Edge Highlight', min: 0, max: 1, step: 0.01 },
  { key: 'specular', label: 'Specular', min: 0, max: 1, step: 0.01 },
  { key: 'fresnel', label: 'Fresnel', min: 0, max: 1.5, step: 0.01 },
  { key: 'distortion', label: 'Distortion', min: 0, max: 0.5, step: 0.01 },
  { key: 'opacity', label: 'Opacity', min: 0.1, max: 1, step: 0.01 },
  { key: 'saturation', label: 'Saturation', min: -1, max: 1, step: 0.01 },
  { key: 'tintStrength', label: 'Tint Strength', min: 0, max: 1, step: 0.01 },
  { key: 'brightness', label: 'Brightness', min: -0.5, max: 0.5, step: 0.01 },
  { key: 'shadowOpacity', label: 'Shadow Opacity', min: 0, max: 1, step: 0.01 },
  { key: 'shadowSpread', label: 'Shadow Spread', min: 0, max: 48, step: 1, format: (v) => `${v}px` },
  { key: 'shadowOffsetY', label: 'Shadow Offset Y', min: -10, max: 24, step: 1, format: (v) => `${v}px` },
  { key: 'cornerRadius', label: 'Corner Radius', min: 0, max: 64, step: 1, format: (v) => `${v}px` },
  { key: 'zRadius', label: 'Z-Radius (Bevel)', min: 4, max: 80, step: 1, format: (v) => `${v}px` },
];

export function GlassTuner() {
  const { config, updateField, resetConfig } = useGlassConfig();
  const { theme } = useApp();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 18, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'expo.out' }
    );
  }, [open]);

  const handleCopy = async () => {
    const snippet = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const isLight = theme === 'light';

  return (
    <div className="fixed right-4 bottom-[86px] md:bottom-5 z-[95] flex flex-col items-end gap-2.5">
      {open && (
        <div
          ref={panelRef}
          data-lenis-prevent
          role="dialog"
          aria-label="LiquidGlass Live Tuner"
          className="w-[310px] max-h-[72vh] rounded-3xl border flex flex-col overflow-hidden"
          style={{
            background: isLight
              ? 'rgba(255, 255, 255, 0.88)'
              : 'rgba(10, 14, 11, 0.9)',
            backdropFilter: 'blur(24px) saturate(140%)',
            WebkitBackdropFilter: 'blur(24px) saturate(140%)',
            borderColor: 'var(--accent-border)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
            color: 'var(--ink)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b shrink-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] accent-text">
                LiquidGlass Tuner
              </div>
              <div className="font-mono-tech text-[9.5px]" style={{ color: 'var(--ink-muted)' }}>
                Adjust &amp; screenshot / copy JSON
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetConfig}
                title="Reset to preset"
                className="btn-tactile p-1.5 rounded-full hover:bg-[var(--border)] cursor-pointer"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close tuner"
                className="btn-tactile p-1.5 rounded-full hover:bg-[var(--border)] cursor-pointer"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* All parameters */}
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-2.5"
          >
            {SLIDERS.map((s) => {
              const val = Number(config[s.key]);
              const display = s.format ? s.format(val) : val.toFixed(s.step < 0.01 ? 3 : 2);
              return (
                <div key={s.key} className="space-y-1">
                  <div className="flex items-center justify-between font-mono-tech text-[10.5px]">
                    <span style={{ color: 'var(--ink-secondary)' }}>{s.label}</span>
                    <span className="font-bold accent-text">{display}</span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={val}
                    onChange={(e) => updateField(s.key, Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#39ff14]"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                  />
                </div>
              );
            })}

            {/* Bevel mode toggle */}
            <div className="pt-1 flex items-center justify-between font-mono-tech text-[10.5px]">
              <span style={{ color: 'var(--ink-secondary)' }}>Bevel Mode</span>
              <div className="flex gap-1">
                {([
                  { v: 0, l: 'Pill (0)' },
                  { v: 1, l: 'Dome (1)' },
                ] as const).map((opt) => (
                  <button
                    key={opt.v}
                    type="button"
                    onClick={() => updateField('bevelMode', opt.v)}
                    className="px-2.5 py-1 rounded-full border text-[10px] font-semibold cursor-pointer"
                    style={
                      config.bevelMode === opt.v
                        ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                        : { borderColor: 'var(--border)', color: 'var(--ink-secondary)' }
                    }
                  >
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Copy JSON Footer */}
          <div className="p-3 border-t shrink-0" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full font-mono-tech text-[11px] font-bold uppercase cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied JSON!' : 'Copy Preset JSON'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        title="LiquidGlass Tuner"
        className="btn-tactile lg-dock inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full font-mono-tech text-[11px] font-bold uppercase tracking-wider cursor-pointer"
        style={{
          color: open ? 'var(--accent)' : 'var(--ink)',
          borderColor: open ? 'var(--accent-border)' : undefined,
        }}
      >
        <SlidersHorizontal className="w-4 h-4 accent-text" />
        <span>Glass</span>
      </button>
    </div>
  );
}
