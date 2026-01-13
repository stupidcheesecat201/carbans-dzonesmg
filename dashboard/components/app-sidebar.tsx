"use client"

import * as React from "react"
import {
  IconChartBar,
  IconDashboard,
  IconDatabaseShare,
  IconInnerShadowTop,
  IconListDetails,
  IconReport,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { isAdmin } from "@/lib/mock-role"

function getNavItems() {
  const baseItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "Transaksi",
      url: "/dashboard/transactions",
      icon: IconListDetails,
    },
  ]

  const adminItems = [
    {
      title: "Manajemen Pengguna",
      url: "/dashboard/users",
      icon: IconUsers,
    },
    {
      title: "Manajemen Bank Sampah",
      url: "/dashboard/waste-banks",
      icon: IconDatabaseShare,
    },
    {
      title: "Faktor Emisi & Konfigurasi Poin",
      url: "/dashboard/scoring",
      icon: IconChartBar,
    },
    {
      title: "Audit & Anomali",
      url: "/dashboard/audit",
      icon: IconReport,
    },
    {
      title: "Pengaturan Sistem",
      url: "/dashboard/settings",
      icon: IconSettings,
    },
  ]

  return isAdmin() ? [...baseItems, ...adminItems] : baseItems
}

const data = {
  user: {
    name: "Admin CARBANS",
    email: "admin@carbans.com",
    avatar: "/avatars/admin.jpg",
  },
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const navItems = getNavItems()
  
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="/dashboard">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">CARBANS</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
