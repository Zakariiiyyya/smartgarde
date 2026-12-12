import { INDOOR, Plant, speciesOf } from "./species";

const DAY = 86400000;
const pad = (n: number) => String(n).padStart(2, "0");
export const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => fmt(new Date());
const dayNum = (s: string) => Math.floor(new Date(s + "T00:00:00Z").getTime() / DAY);

/** Интервал полива: зимой комнатные растения поливаем реже. */
export function effInterval(p: Plant): number {
  const m = new Date().getMonth();
  const winter = m === 11 || m < 2;
  if (INDOOR.includes(p.species) && winter) return Math.round(p.interval * (p.species === "cactus" ? 2 : 1.5));
  return p.interval;
}
export const daysLeft = (p: Plant) => dayNum(p.last) + effInterval(p) - dayNum(todayStr());

/** Прогноз роста: рост замедляется при приближении к максимальной высоте. */
export function forecast(p: Plant): [number, number][] {
  const s = speciesOf(p.species);
  let h = p.height || 20;
  const out: [number, number][] = [];
  const perMonth = s.ann ? s.g / 3 : s.g / 12;
  const points = s.ann ? [1, 2, 3] : [3, 6, 12];
  for (let i = 1; i <= 12; i++) {
    h += perMonth * Math.max(0, 1 - h / s.max) * 1.6;
    if (points.includes(i)) out.push([i, Math.round(h)]);
  }
  return out;
}

export function cleanPlants(a: unknown): Plant[] {
  if (!Array.isArray(a)) return [];
  return a
    .filter((p) => p && typeof p.name === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.last) && p.interval >= 1 && p.id != null)
    .map((p) => ({ ...p, interval: Math.min(365, Math.round(p.interval)), height: +p.height > 0 ? +p.height : 20 }));
}
