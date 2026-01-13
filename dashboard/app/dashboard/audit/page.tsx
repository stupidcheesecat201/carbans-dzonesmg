"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { Unauthorized } from "@/components/blocks/unauthorized"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { isAdmin } from "@/lib/mock-role"
import { auditFlags } from "@/lib/mock-data/audit"
import type { AuditFlag } from "@/lib/types"
import * as React from "react"

export default function AuditPage() {
  const [selectedFlag, setSelectedFlag] = React.useState<AuditFlag | null>(null)

  if (!isAdmin()) {
    return (
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <Unauthorized />
        </SidebarInset>
      </SidebarProvider>
    )
  }

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getFlagTypeLabel = (type: string) => {
    return type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Audit & Anomali
                </h1>
                <p className="text-muted-foreground">
                  Tinjau transaksi berbendera dan anomali
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Transaksi Berbendera</CardTitle>
                  <CardDescription>
                    Transaksi yang memerlukan tinjauan atau verifikasi
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Jenis Bendera</TableHead>
                          <TableHead>ID Transaksi</TableHead>
                          <TableHead>Tingkat Keparahan</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Dibuat Pada</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {auditFlags.map((flag) => (
                          <TableRow
                            key={flag.id}
                            className="cursor-pointer"
                            onClick={() => setSelectedFlag(flag)}
                          >
                            <TableCell className="font-medium">
                              {getFlagTypeLabel(flag.flagType)}
                            </TableCell>
                            <TableCell>
                              <code className="text-xs">{flag.transactionId}</code>
                            </TableCell>
                            <TableCell>
                              <Badge variant={getSeverityVariant(flag.severity)}>
                                {flag.severity === "high" ? "Tinggi" : flag.severity === "medium" ? "Sedang" : "Rendah"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  flag.status === "open" ? "outline" : "default"
                                }
                              >
                                {flag.status === "open" ? "Terbuka" : "Tertutup"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {flag.createdAt}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Flag Detail Sheet */}
        <Sheet open={!!selectedFlag} onOpenChange={() => setSelectedFlag(null)}>
          <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
            {selectedFlag && (
              <>
                <SheetHeader>
                  <SheetTitle>Detail Bendera</SheetTitle>
                  <SheetDescription>
                    {selectedFlag.id} • {selectedFlag.createdAt}
                  </SheetDescription>
                </SheetHeader>

                <div className="mt-6 space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Jenis Bendera
                      </Label>
                      <p className="mt-1 text-base font-medium">
                        {getFlagTypeLabel(selectedFlag.flagType)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        ID Transaksi
                      </Label>
                      <p className="mt-1 text-base font-medium">
                        <code>{selectedFlag.transactionId}</code>
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Tingkat Keparahan
                      </Label>
                      <div className="mt-1">
                        <Badge variant={getSeverityVariant(selectedFlag.severity)}>
                          {selectedFlag.severity === "high" ? "Tinggi" : selectedFlag.severity === "medium" ? "Sedang" : "Rendah"}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Status
                      </Label>
                      <div className="mt-1">
                        <Badge
                          variant={
                            selectedFlag.status === "open" ? "outline" : "default"
                          }
                        >
                          {selectedFlag.status === "open" ? "Terbuka" : "Tertutup"}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {selectedFlag.evidence && (
                    <div>
                      <Label className="text-sm font-medium">Bukti</Label>
                      <div className="mt-2 rounded-md bg-muted p-4">
                        <p className="text-sm">{selectedFlag.evidence}</p>
                      </div>
                    </div>
                  )}

                  {selectedFlag.suggestedAction && (
                    <div>
                      <Label className="text-sm font-medium">
                        Tindakan yang Disarankan
                      </Label>
                      <div className="mt-2 rounded-md border border-primary/20 bg-primary/5 p-4">
                        <p className="text-sm">{selectedFlag.suggestedAction}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="admin-notes">Catatan Admin</Label>
                    <Textarea
                      id="admin-notes"
                      className="mt-2"
                      placeholder="Tambahkan catatan tentang bendera ini..."
                      rows={4}
                    />
                  </div>
                </div>

                <SheetFooter className="mt-6">
                  {selectedFlag.status === "open" && (
                    <Button onClick={() => setSelectedFlag(null)}>
                      Tandai sebagai Terselesaikan
                    </Button>
                  )}
                </SheetFooter>
              </>
            )}
          </SheetContent>
        </Sheet>
      </SidebarInset>
    </SidebarProvider>
  )
}
