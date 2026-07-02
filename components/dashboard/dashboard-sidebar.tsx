"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Rocket, Users, LogOut, Layers, Atom, LayoutDashboard, Sparkles } from "lucide-react"

interface DashboardSidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export function DashboardSidebar({ open, setOpen }: DashboardSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(true) // Inicialmente contraído
  const [isTextVisible, setIsTextVisible] = useState(false)

  // Efecto para manejar la visibilidad del texto con un pequeño retraso para el fade-in
  useEffect(() => {
    let timeout: NodeJS.Timeout
    if (!isCollapsed) {
      timeout = setTimeout(() => {
        setIsTextVisible(true)
      }, 50)
    } else {
      setIsTextVisible(false)
    }
    return () => clearTimeout(timeout)
  }, [isCollapsed])

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {open && <div className="fixed inset-0 z-40 bg-black/80 md:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 bottom-0 left-0 z-40 border-r border-purple-900/50 bg-black/90 backdrop-blur-sm transition-all duration-300 md:translate-x-0 md:static md:z-0
        ${open ? "translate-x-0" : "-translate-x-full"}
        ${isCollapsed ? "w-16" : "w-64"}
      `}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-14 items-center border-b border-purple-900/50 px-4 justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Rocket className="h-6 w-6 text-purple-500" />
              {!isCollapsed && (
                <span
                  className={`text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400 transition-opacity duration-300 ${
                    isTextVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  Q<span className="text-purple-300">oredx</span>
                </span>
              )}
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex h-8 w-8 text-purple-300 hover:bg-purple-900/20"
            >
              {isCollapsed ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              )}
            </Button>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <DashboardNav isCollapsed={isCollapsed} isTextVisible={isTextVisible} />
          </div>
          <div className={`mt-auto p-4 border-t border-purple-900/50 ${isCollapsed ? "flex justify-center" : ""}`}>
            {!isCollapsed ? (
              <>
                <div className="flex items-center gap-3 rounded-lg px-3 py-2">
                  <Avatar className="h-9 w-9 border border-purple-900/50">
                    <AvatarImage src="/placeholder.svg?height=36&width=36" alt="Avatar" />
                    <AvatarFallback className="bg-purple-950/50 text-purple-300">PF</AvatarFallback>
                  </Avatar>
                  <div
                    className={`flex flex-col transition-opacity duration-300 ${isTextVisible ? "opacity-100" : "opacity-0"}`}
                  >
                    <span className="text-sm font-medium">Professor Flux</span>
                    <span className="text-xs text-muted-foreground">professor@qoredx.com</span>
                  </div>
                </div>
                <Link
                  href="/"
                  className={`flex items-center w-full justify-start mt-2 text-purple-300 hover:text-purple-50 hover:bg-purple-900/20 transition-opacity duration-300 px-3 py-2 rounded-md ${isTextVisible ? "opacity-100" : "opacity-0"}`}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log Out
                </Link>
              </>
            ) : (
              <Avatar className="h-9 w-9 border border-purple-900/50">
                <AvatarImage src="/placeholder.svg?height=36&width=36" alt="Avatar" />
                <AvatarFallback className="bg-purple-950/50 text-purple-300">PF</AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}

function DashboardNav({ isCollapsed, isTextVisible }: { isCollapsed: boolean; isTextVisible: boolean }) {
  const pathname = usePathname()

  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard className="h-4 w-4" />,
      variant: "default",
    },
    {
      title: "Estudiantes",
      href: "/dashboard/classroom",
      icon: <Users className="h-4 w-4" />,
      variant: "default",
    },
    {
      title: "Qlusters",
      href: "/dashboard/qlusters",
      icon: <Layers className="h-4 w-4" />,
      variant: "default",
    },
    {
      title: "Qerniums",
      href: "/dashboard/qerniums",
      icon: <Atom className="h-4 w-4" />,
      variant: "default",
    },
    {
      title: "Habilidades",
      href: "/dashboard/skills",
      icon: <Sparkles className="h-4 w-4" />,
      variant: "default",
    },
  ]

  return (
    <nav className="grid items-start gap-2 px-2">
      {navItems.map((item, index) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={index}
            href={item.href}
            className={cn(
              buttonVariants({
                variant: isActive ? "default" : "ghost",
                size: "sm",
              }),
              isActive
                ? "bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white"
                : "hover:bg-purple-900/20 hover:text-purple-300",
              isCollapsed ? "justify-center" : "justify-start",
              "h-9",
            )}
          >
            {item.icon}
            {!isCollapsed && (
              <span className={`ml-2 transition-opacity duration-300 ${isTextVisible ? "opacity-100" : "opacity-0"}`}>
                {item.title}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
