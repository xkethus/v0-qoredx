import type React from "react"
import { Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface DataLoadingStateProps {
  loading: boolean
  error?: string | null
  children?: React.ReactNode
  loadingMessage?: string
  errorMessage?: string
}

export function DataLoadingState({
  loading,
  error,
  children,
  loadingMessage = "Cargando datos...",
  errorMessage = "Error al cargar los datos",
}: DataLoadingStateProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500 mb-4" />
        <h3 className="text-xl font-semibold">{loadingMessage}</h3>
        <p className="text-muted-foreground mt-2">Por favor, espera mientras procesamos tu solicitud.</p>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive" className="bg-red-900/20 border-red-900/50 text-red-300">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{errorMessage}</AlertDescription>
        {error && <p className="mt-2 text-sm">{error}</p>}
      </Alert>
    )
  }

  return <>{children}</>
}
