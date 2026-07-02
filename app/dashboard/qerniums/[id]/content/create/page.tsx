"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import QerniumContentCreator from "@/components/qernium-content-creator"
import { useToast } from "@/components/ui/use-toast"
import type { QerniumContent } from "@/components/qernium-content-creator"

export default function CreateQerniumContentPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const qerniumId = params.id as string

  const handleSaveContent = async (content: QerniumContent) => {
    setIsSubmitting(true)

    try {
      // Aquí iría la lógica para guardar el contenido en la base de datos
      console.log("Guardando contenido para qernium", qerniumId, content)

      // Simular una petición a la API
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Contenido creado",
        description: "El contenido ha sido creado exitosamente",
      })

      // Redirigir a la página del qernium
      router.push(`/dashboard/qerniums/${qerniumId}`)
    } catch (error) {
      console.error("Error al guardar el contenido:", error)
      toast({
        title: "Error",
        description: "Hubo un error al guardar el contenido",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <DashboardHeader heading="Crear Contenido Multimedia" text="Crea contenido multimedia para el Qernium">
        <Link href={`/dashboard/qerniums/${qerniumId}`}>
          <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver al Qernium
          </Button>
        </Link>
      </DashboardHeader>

      <DashboardShell>
        <QerniumContentCreator
          onSave={handleSaveContent}
          onCancel={() => router.push(`/dashboard/qerniums/${qerniumId}`)}
        />
      </DashboardShell>
    </>
  )
}
