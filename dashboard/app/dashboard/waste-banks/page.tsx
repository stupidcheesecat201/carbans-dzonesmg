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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { IconPlus } from "@tabler/icons-react"
import { isAdmin } from "@/lib/mock-role"
import { wasteBanks } from "@/lib/mock-data/waste-banks"
import * as React from "react"

export default function WasteBanksPage() {
  const [createDialogOpen, setCreateDialogOpen] = React.useState(false)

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
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Manajemen Bank Sampah
                  </h1>
                  <p className="text-muted-foreground">
                    Kelola lokasi dan performa bank sampah
                  </p>
                </div>
                <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <IconPlus className="mr-2 size-4" />
                      Tambah Bank Sampah
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Tambah Bank Sampah Baru</DialogTitle>
                      <DialogDescription>
                        Daftarkan lokasi bank sampah baru
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Bank Sampah</Label>
                        <Input id="name" placeholder="Bank Sampah..." />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Lokasi</Label>
                        <Input id="location" placeholder="Kota/Kabupaten" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select>
                          <SelectTrigger id="status">
                            <SelectValue placeholder="Pilih status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Aktif</SelectItem>
                            <SelectItem value="inactive">Nonaktif</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button onClick={() => setCreateDialogOpen(false)}>
                        Tambah Bank Sampah
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Semua Bank Sampah</CardTitle>
                  <CardDescription>
                    Ringkasan performa dan peringkat bank sampah
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Peringkat</TableHead>
                          <TableHead>Nama</TableHead>
                          <TableHead>Lokasi</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">#Setoran</TableHead>
                          <TableHead className="text-right">Total CO₂e</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {wasteBanks.map((wb) => (
                          <TableRow key={wb.id}>
                            <TableCell className="font-bold">
                              #{wb.rank}
                            </TableCell>
                            <TableCell className="font-medium">
                              {wb.name}
                            </TableCell>
                            <TableCell>{wb.location}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  wb.status === "active"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {wb.status === "active" ? "Aktif" : "Nonaktif"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              {wb.depositsCount}
                            </TableCell>
                            <TableCell className="text-right font-mono">
                              {wb.totalCO2e.toFixed(1)} kg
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
      </SidebarInset>
    </SidebarProvider>
  )
}
