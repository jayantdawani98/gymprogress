import type { DayPoint, SetEntry } from "./types";

export function dailyProgress(entries: readonly SetEntry[], exerciseId: string): DayPoint[] {
  const byDay = new Map<string, DayPoint>();
  for (const { exerciseId: id, date, reps, weight } of entries) {
    if (id !== exerciseId) continue;
    const day = byDay.get(date) ?? { date, weight: 0, volume: 0 };
    day.weight = Math.max(day.weight, weight);
    day.volume += reps * weight;
    byDay.set(date, day);
  }
  return [...byDay.values()].sort((a, b) => a.date.localeCompare(b.date));
}
