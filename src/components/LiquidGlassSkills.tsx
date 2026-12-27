import React, { useEffect, useRef, useState } from 'react';
import { LiquidGlass } from '@ybouane/liquidglass';
import { useApp } from '../context/AppContext';
import { useGlassConfig } from '../context/GlassConfigContext';

interface SkillEntry {
  name: string;
  icon: string;
  category: string;
}

/**
 * Full-bleed REAL WebGL @ybouane/liquidglass Skills Stage!
 *
 * CRITICAL BUG FIX (Zero white half-cards forever!):
 * `@ybouane/liquidglass`'s `_prepareSceneCanvas()` fills anything outside `root`
 * children with `#ffffff`. Previously, gliding cards clipped past `bgCanvasRef`
 * at `x < 0` / `x + w > rootW`, turning off-edge cards bright white!
 *
 * Solution:
 *  - Make the OPAQUE `<canvas>` and `root` 640px WIDER than the viewport
 *    (`left: 50%; transform: translateX(-50%); width: calc(100vw + 640px)`)!
 *  - Every card wraps smoothly strictly inside `[40px, rootW - CARD_W - 40px]`,
 *    so its entire `sampleRect` (+ SHADOW_PAD) ALWAYS sits 100% over opaque
 *    emerald Tech/PCB pixels — zero white leaks on ANY card, ever!
 */
export function LiquidGlassSkills({ items }: { items: SkillEntry[] }) {
  const { theme } = useApp();
  const { getThemeConfig } = useGlassConfig();
  const outerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const instRef = useRef<LiquidGlass | null>(null);
  const pausedRef = useRef(false);
  const [webglActive, setWebglActive] = useState(false);
  const [glassReady, setGlassReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isLight = theme === 'light';
  const glassConfig = getThemeConfig({
    cornerRadius: 24,
    zRadius: 28,
    fresnel: 0.16,
    edgeHighlight: 0.1,
    specular: 0,
  });
  const serializedConfig = JSON.stringify(glassConfig);

  // Live-update ALL skill droplets when dragging any slider in GlassTuner!
  useEffect(() => {
    const inst = instRef.current;
    if (!inst) return;
    cardRefs.current.forEach((el) => {
      el.dataset.config = serializedConfig;
      inst.markChanged(el);
    });
  }, [serializedConfig]);

  // Ensure enough cards to fill extra-wide root seamlessly without gaps
  const ensureCount = (arr: SkillEntry[], count: number) => {
    const safe = arr.length > 0 ? arr : items;
    const out: SkillEntry[] = [];
    while (out.length < count) {
      out.push(...safe);
    }
    return out.slice(0, count);
  };

  interface CardMeta {
    item: SkillEntry;
    row: number;
    idx: number;
    isSquare: boolean;
    w: number;
    h: number;
    xOffset: number;
    rowTotalW: number;
  }

  const allCards: CardMeta[] = [];
  if (isMobile) {
    const GAP_M = 16;
    const rowBuckets = [
      ensureCount(items.filter((_, i) => i % 3 === 0), 9),
      ensureCount(items.filter((_, i) => i % 3 === 1), 9),
      ensureCount(items.filter((_, i) => i % 3 === 2), 9),
    ];
    rowBuckets.forEach((bucket, row) => {
      let curX = 0;
      const temp = bucket.map((item, idx) => {
        const isSquare = (row + idx) % 2 === 1;
        const w = isSquare ? 106 : 228;
        const xOffset = curX;
        curX += w + GAP_M;
        return { item, row, idx, isSquare, w, h: 100, xOffset, rowTotalW: 0 };
      });
      temp.forEach((c) => {
        c.rowTotalW = curX;
        allCards.push(c);
      });
    });
  } else {
    const CARD_W = 228;
    const STEP = CARD_W + 24;
    const trackA = ensureCount(items.filter((_, i) => i % 2 === 0), 10);
    const trackB = ensureCount(items.filter((_, i) => i % 2 === 1), 10);
    [trackA, trackB].forEach((track, row) => {
      const rowTotalW = track.length * STEP;
      track.forEach((item, idx) => {
        allCards.push({
          item,
          row,
          idx,
          isSquare: false,
          w: CARD_W,
          h: 88,
          xOffset: idx * STEP,
          rowTotalW,
        });
      });
    });
  }

  // Minimalist Swiss Editorial Backdrop (matching user's Vecteezy/iStock references):
  // Flat solid base + halftone dotted shapes + hollow-ring triangle + diagonal PCB traces
  // + sparse crisp line-art dev glyphs & subtle text — looks stunning refracted through real-time glass!
  const paintTechCanvas = (parallax = 0) => {
    const root = rootRef.current;
    const canvas = bgCanvasRef.current;
    if (!root || !canvas) return;

    const w = root.offsetWidth;
    const h = root.offsetHeight;
    if (w <= 0 || h <= 0) return;

    // Lower backing-store resolution on mobile (<= 2048px @ 1x) so real WebGL LiquidGlass
    // stays fast and well within every mobile GPU's texture limit
    const maxTexW = isMobile ? 2048 : 4096;
    const targetDpr = isMobile ? 1 : (window.devicePixelRatio || 1);
    const dpr = Math.min(targetDpr, maxTexW / Math.max(w, 1));

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pSlow = parallax * 16;
    const pMid = -parallax * 24;
    const pFast = parallax * 32;

    // 1. Flat solid matte base (ZERO gradient)
    ctx.fillStyle = isLight ? '#edf4ef' : '#061108';
    ctx.fillRect(0, 0, w, h);

    const accent = isLight ? '#0fb82d' : '#39ff14';
    const inkSoft = isLight ? 'rgba(11, 17, 12, 0.22)' : 'rgba(246, 248, 246, 0.22)';
    const inkMid = isLight ? 'rgba(11, 17, 12, 0.42)' : 'rgba(246, 248, 246, 0.36)';
    const accentSoft = isLight ? 'rgba(15, 184, 45, 0.34)' : 'rgba(57, 255, 20, 0.38)';
    const accentBold = isLight ? 'rgba(15, 184, 45, 0.68)' : 'rgba(57, 255, 20, 0.62)';

    // Helper: Halftone dotted circle (dot radius tapers left -> right like ref 1)
    const drawHalftoneCircle = (cx: number, cy: number, radius: number, spacing: number, color: string) => {
      ctx.fillStyle = color;
      for (let dy = -radius; dy <= radius; dy += spacing) {
        for (let dx = -radius; dx <= radius; dx += spacing) {
          if (dx * dx + dy * dy > radius * radius) continue;
          const t = (dx + radius) / (radius * 2); // 0 left -> 1 right
          const r = 1.0 + t * (spacing * 0.36);
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Helper: Minimalist hollow-ring triangle (ref 1 bottom-right)
    const drawRingTriangle = (ox: number, oy: number, rows: number, step: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c <= r; c++) {
          ctx.beginPath();
          ctx.arc(c * step, r * step, 3.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    // Helper: Sparse clean 45-deg PCB traces ending in hollow circle pads (ref 2 top-right)
    const drawDiagTraces = (ox: number, oy: number, flipX: number, color: string) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(flipX, 1);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      const paths: [number, number][][] = [
        [[0, 0], [56, 56], [56, 118]],
        [[26, 0], [82, 56], [82, 92]],
        [[52, 0], [98, 46], [136, 46]],
      ];
      paths.forEach((pts) => {
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();
        const end = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(end[0], end[1], 4, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#edf4ef' : '#061108';
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();
    };

    // Helper: Neat sparse dot cluster block
    const drawDotGrid = (ox: number, oy: number, cols: number, rows: number, step: number, color: string) => {
      ctx.fillStyle = color;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          ctx.arc(ox + c * step, oy + r * step, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Repeat minimalist curated compositions across the 2840px canvas (calm negative space!)
    const tileW = 720;
    const labels = ['FULL-STACK // IOT', 'EMBEDDED · AI', 'NODE · ESP32 · REACT', 'DESIGN · SYSTEMS'];
    const devIcons = ['</>', '{ }', '>_', '//'];

    for (let i = 0; i < Math.ceil(w / tileW) + 1; i++) {
      const tx = i * tileW;

      // Halftone dotted circle (signature focal point refracted softly through moving cards)
      drawHalftoneCircle(tx + 170, h * 0.52 + pSlow, 106, 13, i % 2 === 0 ? accentSoft : inkSoft);

      // Diagonal PCB trace cluster tucked on upper-mid area
      drawDiagTraces(tx + 350, 26 + pMid * 0.7, i % 2 === 0 ? 1 : -1, accentBold);

      // Hollow-ring triangle (angled subtly)
      drawRingTriangle(tx + 540, 150 + pMid, 6, 16, i % 2 === 0 ? -0.18 : 0.22, inkMid);

      // Minimal spaced dot matrix accent
      drawDotGrid(tx + 46, 48 + pFast * 0.45, 5, 4, 12, accentSoft);

      // Crisp angled minimal dev glyph
      ctx.save();
      ctx.translate(tx + 468, h * 0.34 + pFast * 0.65);
      ctx.rotate(i % 2 === 0 ? -0.1 : 0.08);
      ctx.font = '700 42px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = i % 2 === 0 ? accentBold : inkMid;
      ctx.fillText(devIcons[i % devIcons.length], 0, 0);
      ctx.restore();

      // Subtle architectural monospace label (refracts crisply under glass bevels!)
      ctx.save();
      ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = isLight ? 'rgba(11, 17, 12, 0.34)' : 'rgba(246, 248, 246, 0.34)';
      ctx.textAlign = 'left';
      ctx.fillText(labels[i % labels.length], tx + 320, h - 30 + pSlow * 0.5);
      ctx.restore();

      // One crisp minimal hairline accent stroke
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(tx + 44, h - 42 + pMid * 0.3);
      ctx.lineTo(tx + 124, h - 42 + pMid * 0.3);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  };

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const computeParallax = () => {
      const outer = outerRef.current;
      if (!outer || reducedMotion) return 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      return Math.max(-1, Math.min(1, centerOffset / (vh * 0.85)));
    };

    let targetP = computeParallax();
    let curP = targetP;
    let lastPaintedP = curP;

    paintTechCanvas(curP);

    const glassEls: HTMLElement[] = [];
    allCards.forEach((_, i) => {
      const el = cardRefs.current.get(i);
      if (el) glassEls.push(el);
    });

    let cancelled = false;
    let raf = 0;

    const rowOffsets = [0, -140, -70];
    const rowSpeeds = isMobile ? [-38, 32, -44] : [-40, 34, 0];
    let lastTs = performance.now();

    // Keep EVERY card STRICTLY inside [32, rootW - cardW - 32] so sampleRect NEVER hits #ffffff!
    const positionCards = (ts: number) => {
      const dt = Math.min(48, ts - lastTs) / 1000;
      lastTs = ts;

      // Smoothly track vertical scroll parallax inside existing rAF loop
      const diff = targetP - curP;
      if (Math.abs(diff) > 0.001) {
        curP += diff * 0.14;
      } else {
        curP = targetP;
      }
      if (Math.abs(curP - lastPaintedP) > 0.002) {
        paintTechCanvas(curP);
        lastPaintedP = curP;
        instRef.current?.markChanged();
      }

      if (!pausedRef.current) {
        for (let r = 0; r < (isMobile ? 3 : 2); r++) {
          rowOffsets[r] += dt * rowSpeeds[r];
        }
      }

      allCards.forEach((entry, i) => {
        const el = cardRefs.current.get(i);
        if (!el) return;
        const totalW = entry.rowTotalW;
        if (rowOffsets[entry.row] <= -totalW) rowOffsets[entry.row] += totalW;
        if (rowOffsets[entry.row] >= 0) rowOffsets[entry.row] -= totalW;

        let x = entry.xOffset + rowOffsets[entry.row];
        while (x < 32) x += totalW;
        while (x > totalW + 32) x -= totalW;

        const y = isMobile
          ? (entry.row === 0 ? 26 - curP * 9 : entry.row === 1 ? 144 + curP * 8 : 262 - curP * 9)
          : (entry.row === 0 ? 60 - curP * 11 : 178 + curP * 11);
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });

      raf = requestAnimationFrame(positionCards);
    };

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        const bg = bgCanvasRef.current;
        if (bg) {
          if (inView) bg.setAttribute('data-dynamic', 'true');
          else bg.removeAttribute('data-dynamic');
        }
      },
      { rootMargin: '160px 0px', threshold: 0 }
    );
    io.observe(rootEl);

    const onScroll = () => {
      if (!inView) return;
      targetP = computeParallax();
    };

    const onResize = () => {
      targetP = computeParallax();
      curP = targetP;
      lastPaintedP = curP;
      paintTechCanvas(curP);
      instRef.current?.markChanged();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    raf = requestAnimationFrame(positionCards);

    const probe = document.createElement('canvas');
    // On mobile (< 768px), skip WebGL for 27 moving cards and use crisp 60fps CSS frosted `.lg-skill-card`
    const gl = isMobile ? null : probe.getContext('webgl2') || probe.getContext('webgl');
    let rafInit = 0;
    let rafPaint1 = 0;
    let rafPaint2 = 0;
    let fallbackTimer = 0;

    if (!gl || glassEls.length === 0) {
      setWebglActive(false);
      setGlassReady(true);
    } else {
      setGlassReady(false);
      // Safety fallback: never leave cards stuck at opacity: 0 if WebGL stalls on any GPU
      fallbackTimer = window.setTimeout(() => {
        if (!cancelled && !instRef.current) {
          setWebglActive(false);
          setGlassReady(true);
        }
      }, 1200);
      // Boot WebGL right after first card positioning frame (no 180ms raw flash!)
      rafInit = requestAnimationFrame(() => {
        if (cancelled) return;
        paintTechCanvas(curP);
        LiquidGlass.init({
          root: rootEl,
          glassElements: glassEls,
          defaults: glassConfig,
        })
          .then((inst) => {
            window.clearTimeout(fallbackTimer);
            if (cancelled) {
              inst.destroy();
              return;
            }
            instRef.current = inst;
            inst.markChanged();
            setWebglActive(true);
            // Wait 2 painted frames before fading cards in already as real LiquidGlass
            rafPaint1 = requestAnimationFrame(() => {
              rafPaint2 = requestAnimationFrame(() => {
                if (!cancelled) setGlassReady(true);
              });
            });
          })
          .catch(() => {
            window.clearTimeout(fallbackTimer);
            if (!cancelled) {
              setWebglActive(false);
              setGlassReady(true);
            }
          });
      });
    }

    return () => {
      cancelled = true;
      io.disconnect();
      window.clearTimeout(fallbackTimer);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(rafInit);
      cancelAnimationFrame(rafPaint1);
      cancelAnimationFrame(rafPaint2);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (instRef.current) {
        instRef.current.destroy();
        instRef.current = null;
      }
      setWebglActive(false);
      setGlassReady(false);
    };
  }, [theme, isMobile, items.length, items[0]?.name]);

  return (
    <div
      ref={outerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative left-1/2 -translate-x-1/2 w-[100vw] h-[396px] md:h-[326px] overflow-hidden"
    >
      {/* Oversized LiquidGlass root (2048px mobile / 2840px desktop) so EVERY card + shadow pad stays 100% over opaque pixels */}
      <div
        ref={rootRef}
        key={`${theme}-${isMobile ? 'mob' : 'desk'}-${items.length}-${items[0]?.name || 'empty'}`}
        className="relative left-1/2 -translate-x-1/2 h-full"
        style={{ width: isMobile ? '2048px' : '2840px' }}
      >
        {/* Direct child 1: OPAQUE flat-geometric <canvas> marked data-dynamic
            so @ybouane/liquidglass re-samples EVERY moving card LIVE at 60fps! */}
        <canvas
          ref={bgCanvasRef}
          data-dynamic="true"
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        />

        {/* Direct children 2..N: REAL WebGL @ybouane/liquidglass (desktop) / CSS frosted glass (mobile 3 rows: square + wide mix) */}
        {allCards.map((entry, i) => {
          const isDarkSvg = entry.item.name.toLowerCase() === 'vercel';
          return (
            <div
              key={`${entry.row}-${entry.idx}-${entry.item.name}`}
              ref={(el) => {
                if (el) cardRefs.current.set(i, el);
                else cardRefs.current.delete(i);
              }}
              data-config={serializedConfig}
              className={`absolute z-10 cursor-default flex ${
                entry.isSquare
                  ? 'flex-col items-center justify-center gap-1.5 px-2.5 py-2 text-center'
                  : 'flex-row items-center gap-3.5 px-4'
              } ${!webglActive && (isMobile || glassReady) ? 'lg-skill-card' : ''}`}
              style={{
                position: 'absolute',
                width: `${entry.w}px`,
                height: `${entry.h}px`,
                borderRadius: entry.isSquare ? '22px' : '24px',
                willChange: 'transform',
                opacity: isMobile || glassReady ? 1 : 0,
                transition: 'opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className={`${
                  entry.isSquare ? 'w-11 h-11 rounded-xl p-2' : 'w-14 h-14 rounded-2xl p-2.5'
                } flex items-center justify-center shrink-0 border`}
                style={{
                  borderColor: isLight ? 'rgba(11,17,12,0.08)' : 'rgba(255,255,255,0.16)',
                  backgroundColor:
                    isDarkSvg && !isLight
                      ? 'rgba(255, 255, 255, 0.94)'
                      : isLight
                      ? 'rgba(255, 255, 255, 0.7)'
                      : 'rgba(255, 255, 255, 0.1)',
                }}
              >
                <img
                  src={entry.item.icon}
                  alt={entry.item.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className={entry.isSquare ? 'w-full min-w-0' : 'min-w-0'}>
                <div
                  className={`font-display font-bold leading-none truncate ${
                    entry.isSquare ? 'text-[15.5px]' : 'text-[22px] md:text-[23px]'
                  }`}
                  style={{ color: isLight ? '#0b110c' : '#f6f8f6' }}
                >
                  {entry.item.name}
                </div>
                {!entry.isSquare && (
                  <div
                    className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] mt-1.5 truncate"
                    style={{
                      color: isLight ? 'rgba(11,17,12,0.62)' : 'rgba(246,248,246,0.66)',
                    }}
                  >
                    {entry.item.category}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Crisp minimal viewport border scrims (clean flat edge crop — no muddy gradient haze) */}
    </div>
  );
}
