type SavingsInput = {
  episodesThisWeek: number
  baselinePerDay: number
  pricePerCig: number
}

export function useSavings({ episodesThisWeek, baselinePerDay, pricePerCig }: SavingsInput) {
  const weekBaseline = baselinePerDay * 7
  const avoided = Math.max(0, weekBaseline - episodesThisWeek)
  return {
    avoided,
    saved: Math.round(avoided * pricePerCig),
    baseline: weekBaseline,
    isPlaceholder: baselinePerDay === 10 && pricePerCig === 20,
  }
}