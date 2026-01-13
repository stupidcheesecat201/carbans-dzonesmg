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
import { IconDownload } from "@tabler/icons-react"
import { isAdmin } from "@/lib/mock-role"

export default function SettingsPage() {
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
                  Pengaturan Sistem
                </h1>
                <p className="text-muted-foreground">
                  Konfigurasi parameter sistem dan integrasi
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* API Configuration */}
                <Card>
                  <CardHeader>
                    <CardTitle>Konfigurasi API</CardTitle>
                    <CardDescription>
                      Pengaturan koneksi layanan backend
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="env">Lingkungan</Label>
                      <Select defaultValue="dev">
                        <SelectTrigger id="env">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dev">Pengembangan</SelectItem>
                          <SelectItem value="prod">Produksi</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="base-url">URL Base Backend</Label>
                      <Input
                        id="base-url"
                        type="url"
                        placeholder="https://api.carbans.com"
                        defaultValue="https://api.carbans.dev"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="api-key">Service API Key</Label>
                      <Input
                        id="api-key"
                        type="password"
                        placeholder="••••••••••••••••"
                      />
                      <p className="text-xs text-muted-foreground">
                        Jaga kunci ini tetap aman dan jangan bagikan
                      </p>
                    </div>
                    
                    <Button className="w-full" disabled>
                      Simpan Pengaturan API
                    </Button>
                  </CardContent>
                </Card>

                {/* Blockchain Integration */}
                <Card>
                  <CardHeader>
                    <CardTitle>Integrasi Blockchain</CardTitle>
                    <CardDescription>
                      Konfigurasi jaringan Polygon
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="treasury">Alamat Dompet Treasury</Label>
                      <Input
                        id="treasury"
                        type="text"
                        value="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4"
                        readOnly
                        className="font-mono text-xs"
                      />
                      <p className="text-xs text-muted-foreground">
                        Baca saja: Dikelola oleh smart contract
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="explorer">URL Polygon Explorer</Label>
                      <Input
                        id="explorer"
                        type="url"
                        value="https://polygonscan.com"
                        readOnly
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="network">Jaringan</Label>
                      <Select defaultValue="mumbai" disabled>
                        <SelectTrigger id="network">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mumbai">Mumbai Testnet</SelectItem>
                          <SelectItem value="mainnet">Polygon Mainnet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Export */}
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Ekspor Data</CardTitle>
                    <CardDescription>
                      Hasilkan laporan dan ekspor data sistem
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <Button variant="outline" disabled>
                        <IconDownload className="mr-2 size-4" />
                        Ekspor Transaksi
                      </Button>
                      <Button variant="outline" disabled>
                        <IconDownload className="mr-2 size-4" />
                        Ekspor Data Pengguna
                      </Button>
                      <Button variant="outline" disabled>
                        <IconDownload className="mr-2 size-4" />
                        Ekspor Laporan Dampak
                      </Button>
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
