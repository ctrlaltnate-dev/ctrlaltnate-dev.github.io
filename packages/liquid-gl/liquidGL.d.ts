export interface LiquidGLOptions {
  engine?: 'auto' | 'webgpu' | 'webgl2' | 'webgl';
  snapshot?: string;
  target: string;
  resolution?: number;
  zIndex?: number;
  content?: string | boolean;
  refraction?: number;
  aberration?: number;
  bevelDepth?: number;
  bevelWidth?: number;
  frost?: number;
  shadow?: boolean;
  specular?: boolean;
  reveal?: 'fade' | 'none';
  tilt?: boolean;
  tiltFactor?: number;
  tiltEase?: number;
  draggable?: boolean;
  interaction?: 'none' | 'fluid';
  interactionStrength?: number;
  interactionRadius?: number;
  interactionViscosity?: number;
  magnify?: number;
  tint?: string | null;
  helper?: boolean;
  on?: {
    init?: (instance: LiquidGLInstance) => void;
    dragstart?: (instance: LiquidGLInstance, info: { x: number; y: number }) => void;
    drag?: (instance: LiquidGLInstance, info: { x: number; y: number }) => void;
    dragend?: (instance: LiquidGLInstance, info: { x: number; y: number }) => void;
  };
}

export interface LiquidGLInstance {
  destroy?: () => void;
  setTint?: (tint: string | null) => void;
  setDraggable?: (draggable: boolean) => void;
}

export interface LiquidGLFactory {
  (options: LiquidGLOptions): LiquidGLInstance | LiquidGLInstance[] | undefined;
  registerDynamic?: (target: string | Element | Element[]) => void;
  syncWith?: (options?: unknown) => { lenis?: unknown; locomotiveScroll?: unknown };
}

declare const liquidGL: LiquidGLFactory;
export default liquidGL;
