"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Edit, Eye, Trash2 } from "lucide-react"
import Link from "next/link"
import { fetchQerniumById } from "@/lib/services/data-service"
import QerniumViewer from "@/components/qernium-viewer"
import { DataLoadingState } from "@/components/data-loading-state"

interface QerniumPageProps {
  params: {
    id: string
  }
}

export default function QerniumPage({ params }: QerniumPageProps) {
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
      <DashboardHeader heading={qernium?.title || "Detalle de Qernium"} text={qernium?.description || ""}>
        <div className="flex gap-2">
          <Link href="/dashboard/qerniums">
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
          {qernium && (
            <>
              <Link href={`/dashboard/qerniums/${id}/edit`}>
                <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
                  <Edit className="mr-2 h-4 w-4" /> Editar
                </Button>
              </Link>
              <Button variant="outline" className="border-red-900/50 text-red-300 hover:bg-red-900/20">
                <Trash2 className="mr-2 h-4 w-4" /> Eliminar
              </Button>
            </>
          )}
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
            <Tabs defaultValue="view" className="space-y-4">
              <TabsList className="bg-black/20 border border-purple-900/50">
                <TabsTrigger
                  value="view"
                  className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300"
                >
                  <Eye className="h-4 w-4 mr-2" /> Vista Previa
                </TabsTrigger>
              </TabsList>
              <TabsContent value="view" className="space-y-4">
                <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)] p-6">
                  <QerniumViewer qernium={qernium} viewOnly={true} userRole="qoremaster" />
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </DataLoadingState>
      </DashboardShell>
    </>
  )
}
