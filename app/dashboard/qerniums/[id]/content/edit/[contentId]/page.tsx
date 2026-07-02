"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import QerniumContentCreator from "@/components/qernium-content-creator"
import { useToast } from "@/components/ui/use-toast"
import type { QerniumContent } from "@/components/qernium-content-creator"
import { fetchQerniumContentById } from "@/lib/services/data-service"

export default function EditQerniumContentPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [content, setContent] = useState<QerniumContent | null>(null)

  const qerniumId = params.id as string
  const contentId = params.contentId as string

  // Cargar el contenido existente
  useEffect(() => {
    const loadContent = async () => {
      setIsLoading(true)
      try {
        // Aquí iría la lógica para cargar el contenido desde la base de datos
        const { data, error } = await fetchQerniumContentById(contentId)

        if (error) {
          throw error
        }

        if (data) {
          // Transformar el contenido al formato esperado por el componente
          setContent(data.content as QerniumContent)
        }
      } catch (error) {
        console.error("Error al cargar el contenido:", error)
        toast({
          title: "Error",
          description: "No se pudo cargar el contenido",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadContent()
  }, [contentId, toast])

  const handleSaveContent = async (content: QerniumContent) => {
    setIsSubmitting(true)

    try {
      // Aquí iría la lógica para actualizar el contenido en la base de datos
      console.log("Actualizando contenido", contentId, content)

      // Simular una petición a la API
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Contenido actualizado",
        description: "El contenido ha sido actualizado exitosamente",
      })

      // Redirigir a la página del qernium
      router.push(`/dashboard/qerniums/${qerniumId}`)
    } catch (error) {
      console.error("Error al actualizar el contenido:", error)
      toast({
        title: "Error",
        description: "Hubo un error al actualizar el contenido",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <DashboardHeader heading="Editar Contenido Multimedia" text="Modifica el contenido multimedia del Qernium">
        <Link href={`/dashboard/qerniums/${qerniumId}`}>
          <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver al Qernium
          </Button>
        </Link>
      </DashboardHeader>

      <DashboardShell>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : content ? (
          <QerniumContentCreator
            initialContent={content}
            onSave={handleSaveContent}
            onCancel={() => router.push(`/dashboard/qerniums/${qerniumId}`)}
          />
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No se encontró el contenido</p>
            <Button className="mt-4" onClick={() => router.push(`/dashboard/qerniums/${qerniumId}`)}>
              Volver al Qernium
            </Button>
          </div>
        )}
      </DashboardShell>
    </>
  )
}
