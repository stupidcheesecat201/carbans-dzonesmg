/**
 * Mock waste bank data
 */

import type { WasteBank } from "@/lib/types"

export const wasteBanks: WasteBank[] = [
  {
    id: "WB-001",
    name: "Bank Sampah Melati",
    location: "Jakarta Selatan",
    status: "active",
    depositsCount: 456,
    totalCO2e: 1834.5,
    rank: 1,
  },
  {
    id: "WB-002",
    name: "Bank Sampah Mawar",
    location: "Jakarta Timur",
    status: "active",
    depositsCount: 389,
    totalCO2e: 1562.3,
    rank: 2,
  },
  {
    id: "WB-003",
    name: "Bank Sampah Anggrek",
    location: "Jakarta Barat",
    status: "active",
    depositsCount: 342,
    totalCO2e: 1398.7,
    rank: 3,
  },
  {
    id: "WB-004",
    name: "Bank Sampah Kenanga",
    location: "Jakarta Utara",
    status: "active",
    depositsCount: 298,
    totalCO2e: 1145.2,
    rank: 4,
  },
  {
    id: "WB-005",
    name: "Bank Sampah Dahlia",
    location: "Jakarta Pusat",
    status: "active",
    depositsCount: 267,
    totalCO2e: 1023.8,
    rank: 5,
  },
  {
    id: "WB-006",
    name: "Bank Sampah Teratai",
    location: "Tangerang",
    status: "active",
    depositsCount: 234,
    totalCO2e: 892.4,
    rank: 6,
  },
  {
    id: "WB-007",
    name: "Bank Sampah Flamboyan",
    location: "Bekasi",
    status: "inactive",
    depositsCount: 45,
    totalCO2e: 167.3,
    rank: 12,
  },
]
