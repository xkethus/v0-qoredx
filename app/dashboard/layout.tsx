"use client"

import type React from "react"

import { useState } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardNavbar } from "@/components/dashboard/dashboard-navbar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen bg-black text-white flex">
        <DashboardSidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col">
          <DashboardNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 p-6 bg-[radial-gradient(ellipse_at_top,rgba(120,41,170,0.1),transparent_50%)]">
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
