"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { fetchQerniumById } from "@/lib/services/data-service"
import QerniumViewer from "@/components/qernium-viewer"
import { DataLoadingState } from "@/components/data-loading-state"

interface QerniumPreviewPageProps {
  params: {
    id: string
  }
}

export default function QerniumPreviewPage({ params }: QerniumPreviewPageProps) {
  const router = useRouter()
  const { id } = params
  const [qernium, setQernium] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Si el ID es "create", redirigir a la página de creación
  useEffect(() => {
    if (id === "create") {
      router.push("/dashboard/qerniums/create")
      return
    }

    const loadQernium = async () => {
      try {
        const { data, error } = await fetchQerniumById(id)
        if (error) {
          throw new Error(`Error fetching qernium with ID ${id}: ${error}`)
        }
        setQernium(data)
      } catch (err) {
        console.error(err)
        setError(err instanceof Error ? err.message : "Error desconocido al cargar el qernium")
      } finally {
        setLoading(false)
      }
    }

    loadQernium()
  }, [id, router])

  // Si el ID es "create", no renderizar nada mientras se redirige
  if (id === "create") {
    return null
  }

  return (
    <>
      <DashboardHeader heading="Vista Previa de Qernium" text={qernium?.title || ""}>
        <div className="flex gap-2">
          <Link href="/dashboard/qerniums">
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
        </div>
      </DashboardHeader>
      <DashboardShell>
        <DataLoadingState
          loading={loading}
          error={error}
          loadingMessage="Cargando qernium..."
          errorMessage={error || "Error al cargar el qernium"}
        >
          {qernium && (
            <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)] p-6">
              <QerniumViewer qernium={qernium} viewOnly={true} userRole="qorexplorer" />
            </Card>
          )}
        </DataLoadingState>
      </DashboardShell>
    </>
  )
}
