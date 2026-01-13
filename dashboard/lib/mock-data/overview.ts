/**
 * Mock data for Overview page
 */

export const overviewStats = {
  totalCO2eReduced: {
    week: 1247.5,
    month: 5823.8,
  },
  totalWasteDeposits: {
    week: 342,
    month: 1456,
  },
  activeWasteBanks: 12,
  weeklyImpactGrowth: 18.5,
}

export const dailyImpactData = [
  { date: "2026-01-06", co2e: 145.2 },
  { date: "2026-01-07", co2e: 168.5 },
  { date: "2026-01-08", co2e: 152.3 },
  { date: "2026-01-09", co2e: 189.7 },
  { date: "2026-01-10", co2e: 201.4 },
  { date: "2026-01-11", co2e: 195.8 },
  { date: "2026-01-12", co2e: 194.6 },
]

export const categoryDistribution = [
  { category: "PET", co2e: 2145.3, percentage: 36.8 },
  { category: "Paper", co2e: 1834.2, percentage: 31.5 },
  { category: "Metal", co2e: 1123.4, percentage: 19.3 },
  { category: "Glass", co2e: 720.9, percentage: 12.4 },
]

export const onChainSummary = {
  committed: 1298,
  pending: 42,
  saved: 116,
}
