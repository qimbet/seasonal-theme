// Seasonal theme: reads palette.json (next to this file) and sets the --season-* CSS variables.
const SRC = new URL('./palette.json', import.meta.url);

export const periodOf = (palette, d = new Date()) => palette.periods.find((p) => p.months.includes(d.getMonth() + 1));

export function apply(palette, d = new Date(), root = document.documentElement) {
  const p = periodOf(palette, d);
  if (!p) return;
  p.hues.forEach((v, i) => root.style.setProperty('--season-h' + i, v));
  root.style.setProperty('--season-sat', p.saturation + '%');
  root.style.setProperty('--season-accent', p.accent);
  root.dataset.season = p.name;
}

export async function install() {
  const res = await fetch(SRC);
  if (!res.ok) throw new Error('palette not found');
  const palette = await res.json();
  apply(palette);
  setInterval(() => apply(palette), 6 * 3600 * 1000);
}
