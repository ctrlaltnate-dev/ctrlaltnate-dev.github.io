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
  blurAmount: 0.72,
  chromAberration: 0.08,
  specular: 0.0,
  edgeHighlight: 0.18,
  fresnel: 1.0,
  distortion: 0.0,
  opacity: 1.0,
  saturation: -0.05,
  tintStrength: 0.0,
  brightness: -0.22,
  shadowOpacity: 0.42,
  shadowSpread: 18,
  shadowOffsetY: 2,
  cornerRadius: 28,
  zRadius: 28,
  bevelMode: 0,
};

/**
 * Exact "Smoked Frost" preset tuned by the user:
 * - Refraction 0.90, Blur 0.72, Chromatic Aberration 0.08, Specular 0.00
 * - Smoked Frost surface: edgeHighlight 0.18, fresnel 1.0, brightness -0.22
 */
export const SMOKED_FROST_DEFAULTS: Partial<GlassConfig> = {
  refraction: 0.9,
  blurAmount: 0.72,
  chromAberration: 0.08,
  specular: 0.0,
  edgeHighlight: 0.18,
  fresnel: 1.0,
  distortion: 0.0,
  opacity: 1.0,
  saturation: -0.05,
  tintStrength: 0.0,
  brightness: -0.22,
  shadowOpacity: 0.42,
  shadowSpread: 18,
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
