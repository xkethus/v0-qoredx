"use client"

import { Button } from "@/components/ui/button"
import { Menu, Bell, Search } from "lucide-react"

interface DashboardNavbarProps {
  onMenuClick?: () => void
}

export function DashboardNavbar({ onMenuClick }: DashboardNavbarProps) {
  return (
    <header className="h-14 border-b border-purple-900/50 bg-black/50 backdrop-blur-sm px-6 flex items-center md:pl-0">
      <Button variant="ghost" size="icon" className="md:hidden text-white" onClick={onMenuClick}>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Toggle Menu</span>
      </Button>
      <div className="ml-auto flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 border-purple-900/50 text-purple-300 hover:bg-purple-900/20"
        >
          <Bell className="h-4 w-4" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 border-purple-900/50 text-purple-300 hover:bg-purple-900/20"
        >
          <Search className="h-4 w-4" />
          <span className="sr-only">Search</span>
        </Button>
      </div>
    </header>
  )
}
