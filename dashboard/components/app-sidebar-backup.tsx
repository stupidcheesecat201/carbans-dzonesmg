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
      title: "Overview",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "Transactions",
      url: "/dashboard/transactions",
      icon: IconListDetails,
    },
  ]

  const adminItems = [
    {
      title: "User Management",
      url: "/dashboard/users",
      icon: IconUsers,
    },
    {
      title: "Waste Bank Management",
      url: "/dashboard/waste-banks",
      icon: IconDatabaseShare,
    },
    {
      title: "Emission Factor & Scoring Config",
      url: "/dashboard/scoring",
      icon: IconChartBar,
    },
    {
      title: "Audit & Anomaly",
      url: "/dashboard/audit",
      icon: IconReport,
    },
    {
      title: "System Settings",
      url: "/dashboard/settings",
      icon: IconSettings,
    },
  ]

  return isAdmin() ? [...baseItems, ...adminItems] : baseItems
}

const data = {
  user: {
    name: "CARBANS Admin",
    email: "admin@carbans.com",
    avatar: "/avatars/admin.jpg",
  },
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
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
        <NavMain items={navItems
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
