import React, { useEffect, useRef, useState } from 'react';
import liquidGL, { type LiquidGLInstance } from '../../packages/liquid-gl/liquidGL.js';
import { useApp } from '../context/AppContext';
import { useGlassConfig } from '../context/GlassConfigContext';

/**
 * Full-bleed edge-to-edge (100vw) WebGPU/WebGL `liquidGL` Hero Stage.
 *
 * - `.hero-gl-snapshot` wraps the opaque `<canvas>` background (painted ONCE on
 *   mount/theme/resize — zero per-frame 2D canvas redraws on scroll!).
 * - `.hero-liquid-gl` is the floating Smoked Frost Hero lens powered by `liquidGL`
 *   (WebGPU -> WebGL2 -> WebGL1 -> CSS backdrop-filter fallback).
 */
export function LiquidGlassShowcase({
  children,
  className = '',
  glassClassName = '',
  cornerRadius = 34,
  zRadius = 42,
}: {
  background?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  glassClassName?: string;
  cornerRadius?: number;
  zRadius?: number;
}) {
  const { theme } = useApp();
  const { getThemeConfig } = useGlassConfig();
  const rootRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<LiquidGLInstance | null>(null);
  const parallaxRef = useRef({ target: 0, cur: 0, raf: 0 });
  const [ready, setReady] = useState(false);
  const [noWebgl, setNoWebgl] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isLight = theme === 'light';
  // On mobile: full-bleed edge-to-edge glass (cornerRadius: 0) with deeper creamy blur!
  // On desktop: iconic floating rounded Smoked Frost WebGL droplet.
  const effectiveRadius = isMobile ? 0 : cornerRadius;
  const glassConfig = getThemeConfig(
    isMobile
      ? {
          cornerRadius: 0,
          zRadius: 0,
          blurAmount: 1.0,
          shadowOpacity: 0,
          edgeHighlight: 0,
          fresnel: 0,
          specular: 0,
          brightness: isLight ? 0.12 : -0.26,
        }
      : {
          cornerRadius,
          zRadius,
        }
  );
  const serializedConfig = JSON.stringify(glassConfig);

  // Live-update tint when theme/config changes
  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst?.setTint) return;
    const baseAlpha = isLight ? 0.28 : 0.42;
    const tintAlpha = Math.max(0.05, Math.min(0.85, baseAlpha + (glassConfig.tintStrength ?? 0) * 0.45));
    inst.setTint(isLight ? `rgba(244, 246, 244, ${tintAlpha.toFixed(2)})` : `rgba(8, 13, 9, ${tintAlpha.toFixed(2)})`);
  }, [isLight, glassConfig.tintStrength, serializedConfig]);

  // Minimalist Swiss Editorial Hero Backdrop (matching user's dotted halftone + minimal PCB references):
  // Flat solid base + halftone dotted shapes + hollow-ring triangle + sparse diagonal traces
  // + minimal dev icons & subtle text tucked cleanly around edges so Hero text stays ultra readable!
  const paintFullBleedScene = (parallax = 0) => {
    const root = rootRef.current;
    const canvas = bgCanvasRef.current;
    if (!root || !canvas) return;

    const w = root.offsetWidth;
    const h = root.offsetHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isNarrow = w < 640;
    const pSlow = parallax * (isNarrow ? 30 : 56);
    const pMid = -parallax * (isNarrow ? 42 : 76);
    const pFast = parallax * (isNarrow ? 54 : 104);

    // 1. Flat solid matte base matching exact theme bg (ZERO gradient!)
    ctx.fillStyle = isLight ? '#f4f6f4' : '#050606';
    ctx.fillRect(0, 0, w, h);

    const inkSoft = isLight ? 'rgba(11, 17, 12, 0.16)' : 'rgba(246, 248, 246, 0.16)';
    const inkMid = isLight ? 'rgba(11, 17, 12, 0.32)' : 'rgba(246, 248, 246, 0.28)';
    const accentSoft = isLight ? 'rgba(15, 184, 45, 0.32)' : 'rgba(57, 255, 20, 0.36)';
    const accentBold = isLight ? 'rgba(15, 184, 45, 0.62)' : 'rgba(57, 255, 20, 0.56)';

    const drawHalftoneCircle = (cx: number, cy: number, radius: number, spacing: number, color: string) => {
      ctx.fillStyle = color;
      for (let dy = -radius; dy <= radius; dy += spacing) {
        for (let dx = -radius; dx <= radius; dx += spacing) {
          if (dx * dx + dy * dy > radius * radius) continue;
          const t = (dx + radius) / (radius * 2);
          const r = 1.0 + t * (spacing * 0.34);
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawRingTriangle = (ox: number, oy: number, rows: number, step: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c <= r; c++) {
          ctx.beginPath();
          ctx.arc(c * step, r * step, 3.3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawDiagTraces = (ox: number, oy: number, flipX: number, scale: number, color: string) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(flipX * scale, scale);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      const paths: [number, number][][] = [
        [[0, 0], [74, 74], [74, 150]],
        [[34, 0], [108, 74], [108, 124]],
        [[68, 0], [130, 62], [182, 62]],
        [[102, 0], [150, 48], [150, 96]],
      ];
      paths.forEach((pts) => {
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();
        const end = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(end[0], end[1], 4.2, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#f4f6f4' : '#050606';
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();
    };

    const drawDotGrid = (ox: number, oy: number, cols: number, rows: number, step: number, color: string) => {
      ctx.fillStyle = color;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          ctx.arc(ox + c * step, oy + r * step, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    if (isNarrow) {
      // Mobile: calm sparse shapes strictly along upper-right & lower-left corners
      drawHalftoneCircle(w * 0.92, h * 0.14 + pSlow * 0.5, 86, 12, accentSoft);
      drawDotGrid(18, h * 0.88 - pSlow * 0.4, 5, 4, 12, inkSoft);
      drawDiagTraces(0, 72 + pMid * 0.4, 1, 0.62, accentBold);
      return;
    }

    // Desktop curated Swiss minimal composition with plenty of calm negative space:
    // 1. Large signature halftone dotted circle upper-right (peeks half behind right edge of Hero droplet!)
    drawHalftoneCircle(w * 0.89, h * 0.28 + pSlow, 168, 16, accentSoft);

    // 2. Subtle monochrome halftone circle lower-left
    drawHalftoneCircle(w * 0.08, h * 0.82 - pSlow * 0.8, 118, 14, inkSoft);

    // 3. Minimal diagonal PCB trace clusters on opposite corners
    drawDiagTraces(w * 0.015, 76 + pMid * 0.65, 1, 1.0, accentBold);
    drawDiagTraces(w * 0.985, h - 180 - pMid * 0.6, -1, 0.92, inkMid);

    // 4. Angled hollow-ring triangle floating near bottom-center
    drawRingTriangle(w * 0.44, h - 140 + pMid * 0.55, 6, 18, -0.22, accentBold);

    // 5. Neat minimal dot cluster upper-center
    drawDotGrid(w * 0.26, 78 + pFast * 0.45, 6, 4, 13, inkSoft);

    // 6. Sparse angled minimal dev glyphs & subtle architectural micro-labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const marks: Array<{ t: string; x: number; y: number; s: number; r: number; c: string }> = [
      { t: '</>', x: 0.055, y: 0.48, s: 38, r: -0.14, c: accentBold },
      { t: '{ }', x: 0.945, y: 0.62, s: 36, r: 0.12, c: accentBold },
      { t: '>_', x: 0.06, y: 0.72, s: 28, r: 0.08, c: inkMid },
    ];
    marks.forEach((m) => {
      ctx.save();
      ctx.translate(m.x * w, m.y * h + pFast * 0.5);
      ctx.rotate(m.r);
      ctx.font = `700 ${m.s}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = m.c;
      ctx.fillText(m.t, 0, 0);
      ctx.restore();
    });
  };

  useEffect(() => {
    const rootEl = rootRef.current;
    const glassEl = glassRef.current;
    if (!rootEl || !glassEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const computeTargetParallax = () => {
      const rect = rootEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      return Math.max(-1, Math.min(1, centerOffset / (vh * 0.62)));
    };

    const applyGlassTransform = (p: number) => {
      if (bgCanvasRef.current) {
        const bgY = p * 44;
        bgCanvasRef.current.style.transform = `translate3d(0, ${bgY.toFixed(1)}px, 0) scale(1.06)`;
      }
      if (isMobile) {
        glassEl.style.transform = `translate3d(0, ${(-p * 18).toFixed(1)}px, 0)`;
      } else {
        const y = -p * 54;
        const sc = 1 - Math.max(0, -p) * 0.022;
        glassEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      }
    };

    parallaxRef.current.target = reducedMotion ? 0 : computeTargetParallax();
    parallaxRef.current.cur = parallaxRef.current.target;
    paintFullBleedScene(0);
    applyGlassTransform(parallaxRef.current.cur);

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let fallbackTimer = 0;
    setReady(false);
    setNoWebgl(false);

    // Self-sleeping GPU-only transform loop (ZERO 2D canvas redraws or texture re-uploads!)
    const stepParallax = () => {
      parallaxRef.current.raf = 0;
      if (cancelled) return;
      const st = parallaxRef.current;
      const diff = st.target - st.cur;
      if (Math.abs(diff) < 0.001) {
        st.cur = st.target;
      } else {
        st.cur += diff * 0.18;
      }

      applyGlassTransform(st.cur);

      if (Math.abs(st.target - st.cur) >= 0.001) {
        parallaxRef.current.raf = requestAnimationFrame(stepParallax);
      }
    };

    const onScroll = () => {
      if (reducedMotion) return;
      parallaxRef.current.target = computeTargetParallax();
      if (!parallaxRef.current.raf) {
        parallaxRef.current.raf = requestAnimationFrame(stepParallax);
      }
    };

    const onResize = () => {
      parallaxRef.current.target = reducedMotion ? 0 : computeTargetParallax();
      parallaxRef.current.cur = parallaxRef.current.target;
      paintFullBleedScene(0);
      applyGlassTransform(parallaxRef.current.cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    if (isMobile) {
      setNoWebgl(true);
      setReady(true);
      return () => {
        cancelled = true;
        if (parallaxRef.current.raf) {
          cancelAnimationFrame(parallaxRef.current.raf);
          parallaxRef.current.raf = 0;
        }
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      };
    }

    fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !instanceRef.current) {
        setNoWebgl(true);
        setReady(true);
      }
    }, 1000);

    // Boot liquidGL (WebGPU -> WebGL2 -> WebGL1 -> CSS fallback)
    raf1 = requestAnimationFrame(() => {
      if (cancelled) return;
      try {
        const res = liquidGL({
          engine: 'auto',
          snapshot: '.hero-gl-snapshot',
          target: '.hero-liquid-gl',
          content: false,
          zIndex: 1,
          resolution: 1.5,
          refraction: 0.025,
          aberration: 0.015,
          bevelDepth: 0.075,
          bevelWidth: 0.14,
          frost: 14,
          shadow: true,
          specular: false,
          reveal: 'none',
          tint: isLight ? 'rgba(244, 246, 244, 0.28)' : 'rgba(8, 13, 9, 0.42)',
          on: {
            init(inst) {
              window.clearTimeout(fallbackTimer);
              if (cancelled) {
                inst?.destroy?.();
                return;
              }
              instanceRef.current = inst;
              raf2 = requestAnimationFrame(() => {
                if (!cancelled) setReady(true);
              });
            },
          },
        });
        const inst = Array.isArray(res) ? res[0] : res;
        if (inst) instanceRef.current = inst;
      } catch {
        window.clearTimeout(fallbackTimer);
        if (!cancelled) {
          setNoWebgl(true);
          setReady(true);
        }
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (parallaxRef.current.raf) {
        cancelAnimationFrame(parallaxRef.current.raf);
        parallaxRef.current.raf = 0;
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (instanceRef.current) {
        instanceRef.current.destroy?.();
        instanceRef.current = null;
      }
      setReady(false);
    };
  }, [theme, isMobile]);

  return (
    <div
      ref={rootRef}
      key={`${theme}-${isMobile ? 'mob' : 'desk'}`}
      className={`relative left-1/2 -translate-x-1/2 w-[100vw] ${
        isMobile ? 'pt-[72px] pb-0 px-0' : 'py-10 sm:py-14 px-4 sm:px-6 lg:px-8'
      } flex justify-center overflow-hidden ${className}`}
    >
      {/* Scoped snapshot layer for liquidGL — zero per-frame 2D redraws */}
      <div className="hero-gl-snapshot absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <canvas
          ref={bgCanvasRef}
          className="w-full h-full block"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Direct child 2: Frame wraps EMPTY liquidGL glass lens (z-1) + crisp interactive DOM content (z-20) */}
      <div
        ref={glassRef}
        className={`relative z-10 w-full max-w-[1280px] ${glassClassName}`}
        style={{ borderRadius: `${effectiveRadius}px` }}
      >
        {/* Dedicated empty glass lens layer — always frosted via CSS vars so GlassTuner sliders react live! */}
        <div
          aria-hidden="true"
          className={`hero-liquid-gl absolute inset-0 z-[1] pointer-events-none ${
            noWebgl || isMobile ? 'webgl-glass-panel-fallback' : ''
          }`}
          style={{
            borderRadius: `${effectiveRadius}px`,
            border: isMobile
              ? 'none'
              : isLight
              ? '1px solid rgba(255, 255, 255, 0.85)'
              : '1px solid rgba(255, 255, 255, 0.16)',
            backdropFilter: `blur(${Math.round((glassConfig.blurAmount ?? 0.72) * 32)}px) saturate(${Math.round((1 + (glassConfig.saturation ?? 0)) * 120)}%)`,
            WebkitBackdropFilter: `blur(${Math.round((glassConfig.blurAmount ?? 0.72) * 32)}px) saturate(${Math.round((1 + (glassConfig.saturation ?? 0)) * 120)}%)`,
            background: isLight
              ? `rgba(244, 246, 244, ${(isMobile ? 0.62 : 0.24 + (glassConfig.tintStrength ?? 0) * 0.45).toFixed(2)})`
              : `rgba(8, 13, 9, ${(isMobile ? 0.56 : 0.34 + (glassConfig.tintStrength ?? 0) * 0.45).toFixed(2)})`,
            boxShadow: isMobile
              ? 'none'
              : isLight
              ? `0 ${glassConfig.shadowOffsetY ?? 2}px ${glassConfig.shadowSpread ?? 18}px rgba(0, 0, 0, ${(glassConfig.shadowOpacity ?? 0.16).toFixed(2)}), inset 0 1px 0 rgba(255, 255, 255, 0.9)`
              : `0 ${glassConfig.shadowOffsetY ?? 2}px ${glassConfig.shadowSpread ?? 18}px rgba(0, 0, 0, ${(glassConfig.shadowOpacity ?? 0.42).toFixed(2)}), inset 0 1px 0 rgba(255, 255, 255, ${(glassConfig.edgeHighlight ?? 0.18).toFixed(2)})`,
          }}
        />
        <div className="relative z-20">{children}</div>
      </div>
    </div>
  );
}
