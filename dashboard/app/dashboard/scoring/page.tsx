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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { IconEdit } from "@tabler/icons-react"
import { isAdmin } from "@/lib/mock-role"
import { emissionFactors, scoringConfig, configVersions } from "@/lib/mock-data/scoring"
import * as React from "react"

export default function ScoringPage() {
  const [editDialogOpen, setEditDialogOpen] = React.useState(false)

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
                  Faktor Emisi & Konfigurasi Poin
                </h1>
                <p className="text-muted-foreground">
                  Kelola parameter perhitungan dan aturan poin
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Emission Factors */}
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Faktor Emisi</CardTitle>
                    <CardDescription>
                      kgCO₂e per kg sampah berdasarkan kategori
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Kategori</TableHead>
                            <TableHead>Faktor (kgCO₂e/kg)</TableHead>
                            <TableHead>Diperbarui Terakhir</TableHead>
                            <TableHead className="w-[100px]"></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {emissionFactors.map((ef) => (
                            <TableRow key={ef.id}>
                              <TableCell className="font-medium">
                                {ef.category}
                              </TableCell>
                              <TableCell className="font-mono">
                                {ef.factor.toFixed(2)}
                              </TableCell>
                              <TableCell>{ef.lastUpdated}</TableCell>
                              <TableCell>
                                <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <IconEdit className="mr-1 size-4" />
                                      Ubah
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent>
                                    <DialogHeader>
                                      <DialogTitle>Ubah Faktor Emisi</DialogTitle>
                                      <DialogDescription>
                                        Perbarui faktor emisi untuk {ef.category}
                                      </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                      <div className="space-y-2">
                                        <Label htmlFor="factor">
                                          Faktor (kgCO₂e/kg)
                                        </Label>
                                        <Input
                                          id="factor"
                                          type="number"
                                          step="0.1"
                                          defaultValue={ef.factor}
                                        />
                                      </div>
                                    </div>
                                    <DialogFooter>
                                      <Button
                                        variant="outline"
                                        onClick={() => setEditDialogOpen(false)}
                                      >
                                        Batal
                                      </Button>
                                      <Button onClick={() => setEditDialogOpen(false)}>
                                        Simpan Perubahan
                                      </Button>
                                    </DialogFooter>
                                  </DialogContent>
                                </Dialog>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                {/* Scoring Config */}
                <Card>
                  <CardHeader>
                    <CardTitle>Konfigurasi Poin</CardTitle>
                    <CardDescription>
                      Aturan perhitungan poin
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Faktor Penskalaan</Label>
                      <p className="mt-1 text-2xl font-bold">
                        {scoringConfig.scalingFactor} poin
                      </p>
                      <p className="text-xs text-muted-foreground">
                        per 1 kgCO₂e dikurangi
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <Label className="text-sm font-medium">
                        Ambang Kepercayaan
                      </Label>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="default">Tinggi</Badge>
                            <span className="ml-2 text-sm text-muted-foreground">
                              ≥ {scoringConfig.confidenceThresholds.high.min * 100}%
                            </span>
                          </div>
                          <span className="text-sm font-medium">
                            {scoringConfig.confidenceThresholds.high.multiplier * 100}% points
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="outline">Sedang</Badge>
                            <span className="ml-2 text-sm text-muted-foreground">
                              {scoringConfig.confidenceThresholds.medium.min * 100}%–
                              {scoringConfig.confidenceThresholds.medium.max * 100}%
                            </span>
                          </div>
                          <span className="text-sm font-medium">
                            {scoringConfig.confidenceThresholds.medium.multiplier * 100}% poin
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="secondary">Rendah</Badge>
                            <span className="ml-2 text-sm text-muted-foreground">
                              &lt; {scoringConfig.confidenceThresholds.low.max * 100}%
                            </span>
                          </div>
                          <span className="text-sm font-medium text-destructive">
                            Verifikasi Diperlukan
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Config Versions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Riwayat Konfigurasi</CardTitle>
                    <CardDescription>
                      Perubahan konfigurasi terbaru
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {configVersions.map((version) => (
                        <div
                          key={version.version}
                          className="flex items-start justify-between border-b pb-3 last:border-0"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{version.version}</Badge>
                              <span className="text-xs text-muted-foreground">
                                {version.timestamp}
                              </span>
                            </div>
                            <p className="text-sm">{version.changes}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
