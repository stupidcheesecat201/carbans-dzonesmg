import type { TransactionStatus } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface StatusBadgeProps {
  status: TransactionStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<TransactionStatus, { label: string; variant: "default" | "secondary" | "outline" }> = {
    committed: { label: "Diproses", variant: "default" },
    pending: { label: "Tertunda On-chain", variant: "outline" },
    saved: { label: "Tersimpan", variant: "secondary" },
  }

  const { label, variant } = variants[status]
  
  return <Badge variant={variant}>{label}</Badge>
}
