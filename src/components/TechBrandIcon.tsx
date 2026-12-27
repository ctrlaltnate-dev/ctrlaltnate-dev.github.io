import React from 'react';
import {
  siAndroid,
  siApple,
  siArduino,
  siBluetooth,
  siC,
  siCplusplus,
  siCss,
  siEspressif,
  siFirebase,
  siGooglemaps,
  siHtml5,
  siKicad,
  siKotlin,
  siLinux,
  siMikrotik,
  siMongodb,
  siNfc,
  siNodedotjs,
  siOpencv,
  siPostgresql,
  siPython,
  siRaspberrypi,
  siReact,
  siScikitlearn,
  siStmicroelectronics,
  siSupabase,
  siSwift,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
} from 'simple-icons';

interface SimpleIconLike {
  title: string;
  path: string;
  hex: string;
}

const BRAND_MATCHERS: Array<{ re: RegExp; icon: SimpleIconLike }> = [
  { re: /raspberry\s*pi/i, icon: siRaspberrypi },
  { re: /kicad/i, icon: siKicad },
  { re: /arduino/i, icon: siArduino },
  { re: /esp32|espressif|nodemcu/i, icon: siEspressif },
  { re: /stm32|stmicro/i, icon: siStmicroelectronics },
  { re: /python/i, icon: siPython },
  { re: /swift|ios/i, icon: siSwift },
  { re: /c\s*\/\s*c\+\+|c\+\+/i, icon: siCplusplus },
  { re: /\bc\b/i, icon: siC },
  { re: /typescript/i, icon: siTypescript },
  { re: /kotlin/i, icon: siKotlin },
  { re: /react/i, icon: siReact },
  { re: /tailwind/i, icon: siTailwindcss },
  { re: /node(\.js|js)?/i, icon: siNodedotjs },
  { re: /html/i, icon: siHtml5 },
  { re: /css/i, icon: siCss },
  { re: /firebase/i, icon: siFirebase },
  { re: /google\s*maps/i, icon: siGooglemaps },
  { re: /postgresql|postgres/i, icon: siPostgresql },
  { re: /mongodb/i, icon: siMongodb },
  { re: /supabase/i, icon: siSupabase },
  { re: /vercel/i, icon: siVercel },
  { re: /mikrotik/i, icon: siMikrotik },
  { re: /bluetooth|ble\b|hc-05/i, icon: siBluetooth },
  { re: /\bnfc\b|rfid|rc522/i, icon: siNfc },
  { re: /image\s*process|opencv|vision/i, icon: siOpencv },
  { re: /knn|svm|scikit/i, icon: siScikitlearn },
  { re: /tensorflow/i, icon: siTensorflow },
  { re: /android/i, icon: siAndroid },
  { re: /apple|macos|final cut/i, icon: siApple },
  { re: /linux/i, icon: siLinux },
];

export function matchBrandIcon(name: string): SimpleIconLike | null {
  for (const entry of BRAND_MATCHERS) {
    if (entry.re.test(name)) return entry.icon;
  }
  return null;
}

export function matchBrandColor(name: string, isDarkSurface: boolean): string {
  const icon = matchBrandIcon(name);
  if (!icon) return isDarkSurface ? '#22f05a' : '#0fb82d';
  // Ensure ultra-dark brand hexes (like #002E5F NFC or #000000 Vercel) stay vivid on dark cards
  const hex = icon.hex.toLowerCase();
  if (isDarkSurface && (hex === '000000' || hex === '002e5f' || hex === '010101' || hex === '151515')) {
    return hex === '002e5f' ? '#38bdf8' : '#22f05a';
  }
  if (!isDarkSurface && hex === 'ffffff') {
    return '#0b110c';
  }
  return `#${icon.hex}`;
}

/**
 * Renders an authentic filled brand SVG from `simple-icons` when available.
 * Inherits `currentColor` cleanly on every Bento tone (dark/light/green/white).
 */
export function TechBrandSvg({
  name,
  className = 'w-7 h-7',
}: {
  name: string;
  className?: string;
}): React.ReactNode | null {
  const icon = matchBrandIcon(name);
  if (!icon) return null;
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      aria-label={icon.title}
      fill="currentColor"
      className={`tech-brand-svg ${className}`}
    >
      <path d={icon.path} />
    </svg>
  );
}
