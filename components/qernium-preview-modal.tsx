"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import QerniumViewer, { type QerniumData } from "@/components/qernium-viewer"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface QerniumPreviewModalProps {
  isOpen: boolean
  onClose: () => void
  qernium: QerniumData | null
  qerniumId?: string
}

export function QerniumPreviewModal({ isOpen, onClose, qernium, qerniumId }: QerniumPreviewModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [qerniumData, setQerniumData] = useState<QerniumData | null>(null)

  // Si se proporciona un qerniumId pero no un qernium, cargar los datos
  useEffect(() => {
    if (qerniumId && !qernium && isOpen) {
      const fetchQerniumData = async () => {
        setLoading(true)
        setError(null)
        try {
          // Aquí deberías implementar la lógica para cargar los datos del qernium por ID
          // Por ahora, usamos un mock
          const mockQernium: QerniumData = {
            id: qerniumId,
            title: "Qernium de ejemplo",
            description: "Este es un qernium de ejemplo cargado por ID",
            bloomLevel: "understand",
            actionVerb: "Comprender",
            estimatedTime: 30,
            content: {
              type: "document",
              title: "Contenido de ejemplo",
              content: "<p>Este es un contenido de ejemplo para el qernium cargado por ID.</p>",
            },
            skills: [],
            creatorId: "system",
            creatorName: "Sistema",
          }

          setQerniumData(mockQernium)
        } catch (err) {
          console.error("Error loading qernium data:", err)
          setError("No se pudo cargar el qernium. Por favor, inténtalo de nuevo más tarde.")
        } finally {
          setLoading(false)
        }
      }

      fetchQerniumData()
    } else if (qernium) {
      setQerniumData(qernium)
    }
  }, [qerniumId, qernium, isOpen])

  // Usar el qernium proporcionado o el cargado por ID
  const displayQernium = qernium || qerniumData

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>Vista Previa del Qernium</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-400 border-t-transparent"></div>
              <p className="text-sm text-muted-foreground">Cargando qernium...</p>
            </div>
          </div>
        ) : error ? (
          <div className="p-8 text-center border border-dashed border-red-900/50 rounded-md">
            <p className="text-red-400">{error}</p>
          </div>
        ) : displayQernium ? (
          <QerniumViewer qernium={displayQernium} viewOnly={true} userRole="qoremaster" />
        ) : (
          <div className="p-8 text-center border border-dashed border-purple-900/50 rounded-md">
            <p className="text-muted-foreground">No se ha seleccionado ningún qernium para previsualizar.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
