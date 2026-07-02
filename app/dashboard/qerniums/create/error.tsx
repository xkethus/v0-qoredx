"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { ArrowLeft, RefreshCcw } from "lucide-react"
import Link from "next/link"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Error en la página de creación de Qernium:", error)
  }, [error])

  return (
    <>
      <DashboardHeader heading="Error" text="Ha ocurrido un error al cargar la página">
        <div className="flex gap-2">
          <Link href="/dashboard/qerniums">
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
        </div>
      </DashboardHeader>
      <DashboardShell>
        <Card className="border-red-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(220,38,38,0.1)]">
          <CardHeader>
            <CardTitle className="text-red-500">Error al cargar la página</CardTitle>
            <CardDescription>Se ha producido un error al intentar cargar esta página</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-red-950/20 border border-red-900/50 rounded-md p-4 text-red-300">
              <p className="font-mono text-sm">{error.message || "Error desconocido"}</p>
              {error.digest && (
                <p className="mt-2 text-xs text-red-400">
                  ID del error: <span className="font-mono">{error.digest}</span>
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={() => reset()}
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
            >
              <RefreshCcw className="mr-2 h-4 w-4" /> Intentar de nuevo
            </Button>
          </CardFooter>
        </Card>
      </DashboardShell>
    </>
  )
}
