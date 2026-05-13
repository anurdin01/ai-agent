export function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return {
    r: parseInt(v.slice(0, 2), 16),
    g: parseInt(v.slice(2, 4), 16),
    b: parseInt(v.slice(4, 6), 16),
  };
}

export function hexToSoft(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const mix = (c: number) => Math.round(c * 0.16 + 255 * 0.84);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

export function hexToSoftFg(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const dark = (c: number) => Math.round(c * 0.55);
  return `rgb(${dark(r)}, ${dark(g)}, ${dark(b)})`;
}
