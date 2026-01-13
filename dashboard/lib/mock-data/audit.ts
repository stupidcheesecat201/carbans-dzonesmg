/**
 * Mock audit flag data
 */

import type { AuditFlag } from "@/lib/types"

export const auditFlags: AuditFlag[] = [
  {
    id: "FLAG-001",
    flagType: "low_confidence",
    severity: "medium",
    status: "open",
    transactionId: "TXN-005",
    createdAt: "2026-01-12 15:25:00",
    evidence: "AI confidence score: 0.67 (below 0.70 threshold)",
    suggestedAction: "Manual verification required - review photo quality",
  },
  {
    id: "FLAG-002",
    flagType: "weight_anomaly",
    severity: "high",
    status: "open",
    transactionId: "TXN-042",
    createdAt: "2026-01-11 10:15:32",
    evidence: "Weight: 45.2kg PET (3x std deviation from mean)",
    suggestedAction: "Contact waste bank to verify scale calibration",
  },
  {
    id: "FLAG-003",
    flagType: "duplicate",
    severity: "high",
    status: "resolved",
    transactionId: "TXN-038",
    createdAt: "2026-01-10 14:22:18",
    evidence: "Similar photo hash detected with TXN-037 (95% match)",
    suggestedAction: "Check if same deposit was submitted twice",
  },
  {
    id: "FLAG-004",
    flagType: "invalid_photo",
    severity: "medium",
    status: "open",
    transactionId: "TXN-051",
    createdAt: "2026-01-09 09:33:45",
    evidence: "Photo quality score: 0.42, blurry/insufficient lighting",
    suggestedAction: "Request new photo from waste bank staff",
  },
  {
    id: "FLAG-005",
    flagType: "double_counting",
    severity: "high",
    status: "open",
    transactionId: "TXN-062",
    createdAt: "2026-01-08 11:58:12",
    evidence: "Same GPS location + timestamp within 2 min of TXN-061",
    suggestedAction: "Review both transactions for potential split deposit",
  },
]
