/**
 * Mock emission factors and scoring config
 */

import type { EmissionFactor } from "@/lib/types"

export const emissionFactors: EmissionFactor[] = [
  { id: "EF-001", category: "PET", factor: 2.9, lastUpdated: "2025-12-01" },
  { id: "EF-002", category: "HDPE", factor: 2.1, lastUpdated: "2025-12-01" },
  { id: "EF-003", category: "Paper", factor: 1.1, lastUpdated: "2025-12-01" },
  { id: "EF-004", category: "Metal", factor: 3.2, lastUpdated: "2025-12-01" },
  { id: "EF-005", category: "Glass", factor: 0.8, lastUpdated: "2025-12-01" },
]

export const scoringConfig = {
  scalingFactor: 10,
  confidenceThresholds: {
    high: { min: 0.9, multiplier: 1.0 },
    medium: { min: 0.7, max: 0.89, multiplier: 0.9 },
    low: { max: 0.69, requiresVerification: true },
  },
}

export const configVersions = [
  {
    version: "v1.2",
    timestamp: "2025-12-01 10:00:00",
    changes: "Updated PET factor from 2.8 to 2.9",
  },
  {
    version: "v1.1",
    timestamp: "2025-11-15 14:30:00",
    changes: "Added HDPE category",
  },
  {
    version: "v1.0",
    timestamp: "2025-10-01 09:00:00",
    changes: "Initial configuration",
  },
]
