const PRICE_PER_EPISODE = 20 // ₹ per cigarette/smoke — adjust to local price
const BASELINE_PER_DAY = 10 // assume user used to smoke ~10/day before tracking

export function useSavings(episodesThisWeek: number) {
  const weekBaseline = BASELINE_PER_DAY * 7
  const avoided = Math.max(0, weekBaseline - episodesThisWeek)
  return {
    avoided,
    saved: avoided * PRICE_PER_EPISODE,
    baseline: weekBaseline,
  }
}