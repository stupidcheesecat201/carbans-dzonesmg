/**
 * Mock user data
 */

import type { User } from "@/lib/types"

export const users: User[] = [
  {
    id: "USR-001",
    email: "ahmad@melati.com",
    role: "petugas",
    assignedWasteBank: "Bank Sampah Melati",
    status: "active",
    createdAt: "2025-11-15",
  },
  {
    id: "USR-002",
    email: "siti@mawar.com",
    role: "petugas",
    assignedWasteBank: "Bank Sampah Mawar",
    status: "active",
    createdAt: "2025-11-20",
  },
  {
    id: "USR-003",
    email: "budi@anggrek.com",
    role: "petugas",
    assignedWasteBank: "Bank Sampah Anggrek",
    status: "active",
    createdAt: "2025-12-01",
  },
  {
    id: "USR-004",
    email: "admin@carbans.com",
    role: "admin",
    status: "active",
    createdAt: "2025-10-01",
  },
  {
    id: "USR-005",
    email: "rina@kenanga.com",
    role: "petugas",
    assignedWasteBank: "Bank Sampah Kenanga",
    status: "active",
    createdAt: "2025-12-10",
  },
  {
    id: "USR-006",
    email: "viewer@carbans.com",
    role: "viewer",
    status: "active",
    createdAt: "2025-12-15",
  },
  {
    id: "USR-007",
    email: "dewi@dahlia.com",
    role: "petugas",
    assignedWasteBank: "Bank Sampah Dahlia",
    status: "disabled",
    createdAt: "2025-11-25",
  },
]
