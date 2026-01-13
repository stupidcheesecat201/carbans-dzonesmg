/**
 * Type definitions for CARBANS dashboard
 */

export type TransactionStatus = "saved" | "pending" | "committed"
export type WasteCategory = "PET" | "HDPE" | "Paper" | "Metal" | "Glass"
export type UserRole = "admin" | "petugas" | "viewer"
export type UserStatus = "active" | "disabled"
export type WasteBankStatus = "active" | "inactive"
export type FlagType = "duplicate" | "low_confidence" | "invalid_photo" | "weight_anomaly" | "double_counting"
export type Severity = "low" | "medium" | "high"
export type AuditStatus = "open" | "resolved"

export interface Transaction {
  id: string
  dateTime: string
  wasteBank: string
  category: WasteCategory
  weight: number
  co2e: number
  points: number
  status: TransactionStatus
  txHash?: string
  photoUrl?: string
  aiConfidence?: number
  emissionFactor?: number
}

export interface User {
  id: string
  email: string
  role: UserRole
  assignedWasteBank?: string
  status: UserStatus
  createdAt: string
}

export interface WasteBank {
  id: string
  name: string
  location: string
  status: WasteBankStatus
  depositsCount: number
  totalCO2e: number
  rank: number
}

export interface EmissionFactor {
  id: string
  category: WasteCategory
  factor: number
  lastUpdated: string
}

export interface AuditFlag {
  id: string
  flagType: FlagType
  severity: Severity
  status: AuditStatus
  transactionId: string
  createdAt: string
  evidence?: string
  suggestedAction?: string
}
