import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { TransactionsTable } from "@/components/blocks/transactions-table"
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

export default function TransactionsPage() {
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
                  Transaksi
                </h1>
                <p className="text-muted-foreground">
                  Lihat dan kelola transaksi setoran sampah
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Semua Transaksi</CardTitle>
                  <CardDescription>
                    Jelajahi semua setoran sampah dengan opsi penyaringan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <TransactionsTable />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
