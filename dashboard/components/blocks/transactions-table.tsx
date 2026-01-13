"use client"

import * as React from "react"
import { IconCopy, IconDownload, IconExternalLink } from "@tabler/icons-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "@/components/blocks/status-badge"
import { transactions } from "@/lib/mock-data/transactions"
import type { Transaction } from "@/lib/types"

export function TransactionsTable() {
  const [selectedTransaction, setSelectedTransaction] = React.useState<Transaction | null>(null)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // In a real app, show a toast here
  }

  const shortenHash = (hash: string) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid gap-4 md:grid-cols-4">
        <Input type="date" placeholder="Tanggal mulai" />
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Bank Sampah" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="melati">Bank Sampah Melati</SelectItem>
            <SelectItem value="mawar">Bank Sampah Mawar</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="pet">PET</SelectItem>
            <SelectItem value="paper">Kertas</SelectItem>
            <SelectItem value="metal">Logam</SelectItem>
            <SelectItem value="glass">Kaca</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="committed">Diproses</SelectItem>
            <SelectItem value="pending">Tertunda</SelectItem>
            <SelectItem value="saved">Tersimpan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <Button variant="outline" disabled>
          <IconDownload className="mr-2 size-4" />
          Ekspor CSV
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tanggal/Waktu</TableHead>
              <TableHead>Bank Sampah</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Berat (kg)</TableHead>
              <TableHead className="text-right">CO₂e (kg)</TableHead>
              <TableHead className="text-right">Poin</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Hash Tx</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow
                key={transaction.id}
                className="cursor-pointer"
                onClick={() => setSelectedTransaction(transaction)}
              >
                <TableCell className="font-medium">
                  {transaction.dateTime}
                </TableCell>
                <TableCell>{transaction.wasteBank}</TableCell>
                <TableCell>
                  <Badge variant="outline">{transaction.category}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {transaction.weight.toFixed(2)}
                </TableCell>
                <TableCell className="text-right">
                  {transaction.co2e.toFixed(2)}
                </TableCell>
                <TableCell className="text-right">
                  {transaction.points}
                </TableCell>
                <TableCell>
                  <StatusBadge status={transaction.status} />
                </TableCell>
                <TableCell>
                  {transaction.txHash ? (
                    <div className="flex items-center gap-2">
                      <code className="text-xs">
                        {shortenHash(transaction.txHash)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          copyToClipboard(transaction.txHash!)
                        }}
                      >
                        <IconCopy className="size-3" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Transaction Detail Dialog */}
      <Dialog
        open={!!selectedTransaction}
        onOpenChange={() => setSelectedTransaction(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Transaksi</DialogTitle>
            <DialogDescription>
              {selectedTransaction?.id} • {selectedTransaction?.dateTime}
            </DialogDescription>
          </DialogHeader>
          
          {selectedTransaction && (
            <div className="space-y-6">
              {/* Photo Placeholder */}
              <div className="aspect-video w-full rounded-md border bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">
                  Placeholder Foto
                </span>
              </div>

              {/* Details Grid */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Bank Sampah
                  </p>
                  <p className="text-base font-medium">
                    {selectedTransaction.wasteBank}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Kategori
                  </p>
                  <p className="text-base font-medium">
                    {selectedTransaction.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Berat
                  </p>
                  <p className="text-base font-medium">
                    {selectedTransaction.weight.toFixed(2)} kg
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Kepercayaan AI
                  </p>
                  <p className="text-base font-medium">
                    {selectedTransaction.aiConfidence
                      ? `${(selectedTransaction.aiConfidence * 100).toFixed(1)}%`
                      : "—"}
                  </p>
                </div>
              </div>

              <Separator />

              {/* Calculation */}
              <div>
                <h4 className="mb-3 text-sm font-semibold">
                  Perhitungan CO₂e
                </h4>
                <div className="space-y-2 rounded-md bg-muted p-4">
                  <div className="flex justify-between text-sm">
                    <span>Berat:</span>
                    <span className="font-mono">
                      {selectedTransaction.weight.toFixed(2)} kg
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Faktor Emisi:</span>
                    <span className="font-mono">
                      {selectedTransaction.emissionFactor?.toFixed(2)} kgCO₂e/kg
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Kepercayaan AI:</span>
                    <span className="font-mono">
                      {selectedTransaction.aiConfidence
                        ? (selectedTransaction.aiConfidence * 100).toFixed(1)
                        : "—"}%
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total CO₂e:</span>
                    <span className="font-mono">
                      {selectedTransaction.co2e.toFixed(2)} kg
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Poin Diberikan:</span>
                    <span className="font-mono">
                      {selectedTransaction.points}
                    </span>
                  </div>
                </div>
              </div>

              {/* Transaction Hash */}
              {selectedTransaction.txHash && (
                <>
                  <Separator />
                  <div>
                    <p className="mb-2 text-sm font-medium text-muted-foreground">
                      Hash Transaksi
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 rounded-md bg-muted px-3 py-2 text-xs">
                        {selectedTransaction.txHash}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(selectedTransaction.txHash!)}
                      >
                        <IconCopy className="size-4" />
                      </Button>
                    </div>
                    <Button
                      variant="link"
                      className="mt-2 h-auto p-0"
                      disabled
                    >
                      <IconExternalLink className="mr-1 size-4" />
                      Lihat di Polygon Explorer
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
