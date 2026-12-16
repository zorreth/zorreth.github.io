interface VantaEffect {
  destroy: () => void;
  resize: () => void;
  setOptions: (options: Record<string, unknown>) => void;
}

interface VantaOptions {
  el: HTMLElement | string;

  mouseControls?: boolean;
  touchControls?: boolean;
  gyroControls?: boolean;

  minHeight?: number;
  minWidth?: number;

  scale?: number;
  scaleMobile?: number;

  speed?: number;

  skyColor?: number;
  cloudColor?: number;
  cloudShadowColor?: number;
  sunColor?: number;
  sunGlareColor?: number;
  sunlightColor?: number;
}

interface Vanta {
  CLOUDS: (options: VantaOptions) => VantaEffect;
}

declare const VANTA: Vanta;

interface Window {
  VANTA: Vanta;
  THREE: typeof import('three');
}
