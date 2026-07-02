"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { QerniumContentViewer } from "@/components/qernium-content-viewer"
import { ArrowLeft, Edit, Eye } from "lucide-react"
import Link from "next/link"

export default function QerniumContentPage() {
  const params = useParams()
  const router = useRouter()
  const qerniumId = params.id as string
  const [viewMode, setViewMode] = useState<"qorexplorer" | "qoremaster">("qorexplorer")

  // Función para cambiar el modo de visualización
  const toggleViewMode = () => {
    setViewMode(viewMode === "qorexplorer" ? "qoremaster" : "qorexplorer")
  }

  return (
    <>
      <DashboardHeader heading="Contenido del Qernium" text="Visualiza el contenido detallado del qernium">
        <div className="flex gap-2">
          <Link href={`/dashboard/qerniums/${qerniumId}`}>
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
          <Button
            variant="outline"
            className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20"
            onClick={toggleViewMode}
          >
            <Eye className="mr-2 h-4 w-4" /> Modo: {viewMode === "qorexplorer" ? "QoreXplorer" : "QoreMaster"}
          </Button>
          <Link href={`/dashboard/qerniums/${qerniumId}/edit`}>
            <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
              <Edit className="mr-2 h-4 w-4" /> Editar
            </Button>
          </Link>
        </div>
      </DashboardHeader>
      <DashboardShell>
        <QerniumContentViewer qerniumId={qerniumId} />
      </DashboardShell>
    </>
  )
}
