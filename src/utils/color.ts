type Hsv = { h: number; s: number; v: number };

function hexToHsv(hex: string): Hsv {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);

  let h = 0;
  if (delta > 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
  }
  return { h: (h * 60 + 360) % 360, s: max === 0 ? 0 : delta / max, v: max };
}

function hsvToHex({ h, s, v }: Hsv): string {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    const value = v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

/** Status bar shade of a header colour. */
export function darken(hex: string): string {
  const hsv = hexToHsv(hex);
  return hsvToHex({ ...hsv, v: hsv.v * 0.8 });
}

/** Rotate the hue backwards by the given number of degrees (0-360). */
export function shiftHue(hex: string, degrees: number): string {
  const hsv = hexToHsv(hex);
  return hsvToHex({ ...hsv, h: (hsv.h - degrees + 360) % 360 });
}
