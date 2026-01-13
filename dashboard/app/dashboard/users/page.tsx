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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { IconDotsVertical, IconPlus } from "@tabler/icons-react"
import { isAdmin } from "@/lib/mock-role"
import { users } from "@/lib/mock-data/users"
import * as React from "react"

export default function UsersPage() {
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

  const handleCreateUser = () => {
    // UI only - just close dialog
    setCreateDialogOpen(false)
    // TODO: Show toast "Coming soon"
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
                    Manajemen Pengguna
                  </h1>
                  <p className="text-muted-foreground">
                    Kelola akun pengguna dan izin
                  </p>
                </div>
                <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <IconPlus className="mr-2 size-4" />
                      Buat Pengguna
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Buat Pengguna Baru</DialogTitle>
                      <DialogDescription>
                        Tambahkan pengguna baru ke sistem CARBANS
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="user@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Peran</Label>
                        <Select>
                          <SelectTrigger id="role">
                            <SelectValue placeholder="Pilih peran" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="petugas">Petugas</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="viewer">Penonton</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="wastebank">Bank Sampah Ditugaskan</Label>
                        <Select>
                          <SelectTrigger id="wastebank">
                            <SelectValue placeholder="Pilih bank sampah" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="melati">Bank Sampah Melati</SelectItem>
                            <SelectItem value="mawar">Bank Sampah Mawar</SelectItem>
                            <SelectItem value="anggrek">Bank Sampah Anggrek</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="temp-password">Kata Sandi Sementara</Label>
                        <Input
                          id="temp-password"
                          type="text"
                          placeholder="Link undangan yang dibuat otomatis"
                          disabled
                        />
                        <p className="text-xs text-muted-foreground">
                          Email undangan akan dikirim ke pengguna
                        </p>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button onClick={handleCreateUser}>Buat Pengguna</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Semua Pengguna</CardTitle>
                  <CardDescription>
                    Kelola akun pengguna dan tingkat akses mereka
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Peran</TableHead>
                          <TableHead>Bank Sampah Ditugaskan</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Dibuat Pada</TableHead>
                          <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {users.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium">
                              {user.email}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{user.role}</Badge>
                            </TableCell>
                            <TableCell>
                              {user.assignedWasteBank || "—"}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  user.status === "active"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {user.status === "active" ? "Aktif" : "Nonaktif"}
                              </Badge>
                            </TableCell>
                            <TableCell>{user.createdAt}</TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <IconDotsVertical className="size-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Tindakan</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>Ubah Peran</DropdownMenuItem>
                                  <DropdownMenuItem>Atur Ulang Sandi</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    {user.status === "active"
                                      ? "Nonaktifkan Pengguna"
                                      : "Aktifkan Pengguna"}
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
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
