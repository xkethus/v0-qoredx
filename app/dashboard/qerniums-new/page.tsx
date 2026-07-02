"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function QerniumsNewPage() {
  return (
    <>
      <DashboardHeader heading="Crear Qernium (Alternativo)" text="Página alternativa para crear qerniums">
        <div className="flex gap-2">
          <Link href="/dashboard/qerniums">
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
        </div>
      </DashboardHeader>
      <DashboardShell>
        <Card>
          <CardHeader>
            <CardTitle>Formulario Alternativo</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Esta es una página alternativa para la creación de qerniums.</p>
          </CardContent>
        </Card>
      </DashboardShell>
    </>
  )
}
