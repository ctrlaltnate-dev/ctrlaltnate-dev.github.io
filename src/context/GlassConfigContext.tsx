import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type { GlassConfig } from '@ybouane/liquidglass';
import { DEFAULTS } from '@ybouane/liquidglass';
import { SMOKED_FROST_DEFAULTS } from '../lib/glassPreset';
import { useApp } from './AppContext';

export type TunableGlassConfig = Pick<
  GlassConfig,
  | 'refraction'
  | 'blurAmount'
  | 'chromAberration'
  | 'edgeHighlight'
  | 'specular'
  | 'fresnel'
  | 'distortion'
  | 'opacity'
  | 'saturation'
  | 'tintStrength'
  | 'brightness'
  | 'shadowOpacity'
  | 'shadowSpread'
  | 'shadowOffsetY'
  | 'cornerRadius'
  | 'zRadius'
  | 'bevelMode'
>;

export const BASE_TUNABLE: TunableGlassConfig = {
  ...DEFAULTS,
  ...SMOKED_FROST_DEFAULTS,
} as TunableGlassConfig;

interface GlassConfigContextValue {
  config: TunableGlassConfig;
  updateField: <K extends keyof TunableGlassConfig>(key: K, value: TunableGlassConfig[K]) => void;
  resetConfig: () => void;
  getThemeConfig: (overrides?: Partial<GlassConfig>) => Partial<GlassConfig>;
}

const GlassConfigContext = createContext<GlassConfigContextValue | null>(null);

const STORAGE_KEY = 'glass-preset-dev';

export function GlassConfigProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useApp();
  const [config, setConfig] = useState<TunableGlassConfig>(BASE_TUNABLE);

  // Ensure the newly locked global preset always overrides any previous dev tweak
  useEffect(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const updateField = useCallback(
    <K extends keyof TunableGlassConfig>(key: K, value: TunableGlassConfig[K]) => {
      setConfig((prev) => {
        const next = { ...prev, [key]: value };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const resetConfig = useCallback(() => {
    setConfig(BASE_TUNABLE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  // Push live values to CSS custom properties so EVERY .lg-dock / .lg-surface / modal responds immediately!
  useEffect(() => {
    const root = document.documentElement;
    const blurPx = Math.round(config.blurAmount * 28);
    const satPct = Math.round((1 + config.saturation) * 100);
    const effectiveBrightness =
      theme === 'light' && config.brightness === BASE_TUNABLE.brightness ? 0.08 : config.brightness;
    const brightVal = Math.max(0.45, Math.min(1.5, 1 + effectiveBrightness));
    root.style.setProperty('--lg-blur', `${blurPx}px`);
    root.style.setProperty('--lg-sat', `${satPct}%`);
    root.style.setProperty('--lg-bright', `${brightVal.toFixed(2)}`);
    root.style.setProperty('--lg-edge', `${Math.max(0, Math.min(1, config.edgeHighlight)).toFixed(2)}`);
    root.style.setProperty('--lg-shadow-op', `${config.shadowOpacity.toFixed(2)}`);
    root.style.setProperty('--lg-shadow-spread', `${config.shadowSpread}px`);
    root.style.setProperty('--lg-shadow-y', `${config.shadowOffsetY}px`);
  }, [config, theme]);

  const getThemeConfig = useCallback(
    (overrides: Partial<GlassConfig> = {}): Partial<GlassConfig> => {
      if (theme === 'light' && config.brightness === BASE_TUNABLE.brightness) {
        return {
          ...config,
          brightness: 0.1,
          shadowOpacity: Math.min(config.shadowOpacity, 0.2),
          ...overrides,
        };
      }
      return { ...config, ...overrides };
    },
    [config, theme]
  );

  const value = useMemo(
    () => ({ config, updateField, resetConfig, getThemeConfig }),
    [config, updateField, resetConfig, getThemeConfig]
  );

  return <GlassConfigContext.Provider value={value}>{children}</GlassConfigContext.Provider>;
}

export function useGlassConfig(): GlassConfigContextValue {
  const ctx = useContext(GlassConfigContext);
  if (!ctx) throw new Error('useGlassConfig must be used inside GlassConfigProvider');
  return ctx;
}
