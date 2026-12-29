import type { ThemeMode } from '../types/portfolio';

export interface GlassConfig {
  refraction: number;
  blurAmount: number;
  chromAberration: number;
  specular: number;
  edgeHighlight: number;
  fresnel: number;
  distortion: number;
  opacity: number;
  saturation: number;
  tintStrength: number;
  brightness: number;
  shadowOpacity: number;
  shadowSpread: number;
  shadowOffsetY: number;
  cornerRadius: number;
  zRadius: number;
  bevelMode: number;
}

export const GLASS_DEFAULTS: GlassConfig = {
  refraction: 0.9,
  blurAmount: 0.12,
  chromAberration: 0.08,
  specular: 0.22,
  edgeHighlight: 0.02,
  fresnel: 1,
  distortion: 0.24,
  opacity: 1,
  saturation: -0.01,
  tintStrength: 0,
  brightness: -0.01,
  shadowOpacity: 0.1,
  shadowSpread: 32,
  shadowOffsetY: 2,
  cornerRadius: 28,
  zRadius: 28,
  bevelMode: 0,
};

/**
 * Exact user-locked CSS Frosted Glass preset (Dec 29, 2026)
 */
export const SMOKED_FROST_DEFAULTS: Partial<GlassConfig> = {
  refraction: 0.9,
  blurAmount: 0.12,
  chromAberration: 0.08,
  specular: 0.22,
  edgeHighlight: 0.02,
  fresnel: 1,
  distortion: 0.24,
  opacity: 1,
  saturation: -0.01,
  tintStrength: 0,
  brightness: -0.01,
  shadowOpacity: 0.1,
  shadowSpread: 32,
  shadowOffsetY: 2,
};

/** Dock-specific blur amount override */
export const DOCK_BLUR_AMOUNT = 0.2;

export function smokedFrostForTheme(
  theme: ThemeMode,
  overrides: Partial<GlassConfig> = {}
): Partial<GlassConfig> {
  if (theme === 'light') {
    return {
      ...SMOKED_FROST_DEFAULTS,
      brightness: 0.1,
      shadowOpacity: 0.16,
      ...overrides,
    };
  }
  return {
    ...SMOKED_FROST_DEFAULTS,
    ...overrides,
  };
}

export function smokedFrostConfig(overrides: Partial<GlassConfig> = {}): string {
  return JSON.stringify({
    ...SMOKED_FROST_DEFAULTS,
    ...overrides,
  });
}
