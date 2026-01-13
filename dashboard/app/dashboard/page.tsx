import { AppSidebar } from "@/components/app-sidebar"
import { MetricCards } from "@/components/blocks/metric-cards"
import { ImpactChart } from "@/components/blocks/impact-chart"
import { CategoryImpact, OnChainStatus } from "@/components/blocks/overview-widgets"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ringkasan - CARBANS",
  description: "Ringkasan dashboard CARBANS",
}

export default function Page() {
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
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <MetricCards />
              <div className="grid gap-4 px-4 lg:px-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="lg:col-span-4">
                  <ImpactChart />
                </div>
                <div className="space-y-4 lg:col-span-3">
                  <CategoryImpact />
                  <OnChainStatus />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
