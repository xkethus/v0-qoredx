"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Atom, ArrowLeft, Info, FileText, Video, BookOpen, LinkIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  createQernium,
  generateRandomQernium,
  type BloomLevel,
  type ContentTypeQernium,
} from "@/lib/services/data-service"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { QerniumContent } from "@/components/qernium-content-creator"

export default function CreateQerniumPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [createdId, setCreatedId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("basic")
  const [showContentCreator, setShowContentCreator] = useState(false)
  const [qerniumContent, setQerniumContent] = useState<QerniumContent | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    bloomLevel: "remember" as BloomLevel,
    actionVerb: "Identificar",
    estimatedTime: 30,
    qlusters: [] as string[],
    color: "purple",
    contentType: "texto" as ContentTypeQernium,
    status: "draft",
    coverImage: "/abstract-geometric-pattern.png",
    content: null as any,
  })

  const [newQluster, setNewQluster] = useState("")

  const bloomLevelOptions = [
    { value: "remember", label: "Recordar", verbs: ["Identificar", "Recordar", "Reconocer", "Listar", "Definir"] },
    {
      value: "understand",
      label: "Comprender",
      verbs: ["Explicar", "Describir", "Interpretar", "Resumir", "Comprender"],
    },
    { value: "apply", label: "Aplicar", verbs: ["Aplicar", "Implementar", "Utilizar", "Ejecutar", "Resolver"] },
    { value: "analyze", label: "Analizar", verbs: ["Analizar", "Examinar", "Comparar", "Diferenciar", "Categorizar"] },
    { value: "evaluate", label: "Evaluar", verbs: ["Evaluar", "Juzgar", "Valorar", "Criticar", "Justificar"] },
    { value: "create", label: "Crear", verbs: ["Crear", "Diseñar", "Desarrollar", "Formular", "Componer"] },
  ]

  const contentTypeOptions = [
    { value: "texto", label: "Texto", icon: FileText },
    { value: "video", label: "Video", icon: Video },
    { value: "quiz", label: "Quiz", icon: FileText },
    { value: "tarea", label: "Tarea", icon: BookOpen },
    { value: "enlace", label: "Enlace", icon: LinkIcon },
  ]

  const colorOptions = [
    { value: "purple", label: "Morado" },
    { value: "cyan", label: "Cian" },
    { value: "pink", label: "Rosa" },
    { value: "amber", label: "Ámbar" },
    { value: "blue", label: "Azul" },
    { value: "green", label: "Verde" },
    { value: "red", label: "Rojo" },
    { value: "orange", label: "Naranja" },
    { value: "yellow", label: "Amarillo" },
    { value: "teal", label: "Verde azulado" },
    { value: "indigo", label: "Índigo" },
  ]

  // Mapear el tipo de contenido del formulario al tipo de contenido del creador
  const mapContentType = (type: ContentTypeQernium) => {
    switch (type) {
      case "texto":
        return "document"
      case "video":
        return "video"
      case "quiz":
        return "quiz"
      case "tarea":
        return "assignment"
      case "enlace":
        return "link"
      default:
        return "document"
    }
  }

  const handleBloomLevelChange = (value: string) => {
    const level = value as BloomLevel
    const verbs = bloomLevelOptions.find((option) => option.value === level)?.verbs || []
    setFormData({
      ...formData,
      bloomLevel: level,
      actionVerb: verbs[0] || "",
    })
  }

  const addQluster = () => {
    if (newQluster && !formData.qlusters.includes(newQluster)) {
      setFormData({
        ...formData,
        qlusters: [...formData.qlusters, newQluster],
      })
      setNewQluster("")
    }
  }

  const removeQluster = (qluster: string) => {
    setFormData({
      ...formData,
      qlusters: formData.qlusters.filter((q) => q !== qluster),
    })
  }

  const handleContentTypeSelect = (type: ContentTypeQernium) => {
    setFormData({
      ...formData,
      contentType: type,
    })
    setShowContentCreator(true)
  }

  const handleContentSave = (content: QerniumContent) => {
    setQerniumContent(content)
    setFormData({
      ...formData,
      content: content,
    })
    setShowContentCreator(false)
  }

  const handleContentCancel = () => {
    setShowContentCreator(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(null)
    setCreatedId(null)

    try {
      const dataToSubmit = {
        ...formData,
        content: qerniumContent,
      }

      const { data, error } = await createQernium(dataToSubmit)

      if (error) {
        throw error
      }

      if (data) {
        setCreatedId(data.id)
        setSuccess(`Qernium "${data.title}" creado exitosamente con ID ${data.id}`)
        // Esperar 2 segundos y luego redirigir
        setTimeout(() => {
          router.push("/dashboard/qerniums")
        }, 2000)
      }
    } catch (err) {
      console.error("Error creating qernium:", err)
      setError(err instanceof Error ? err.message : "Error desconocido al crear el qernium")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGenerateRandom = () => {
    const randomQernium = generateRandomQernium()
    setFormData({
      ...randomQernium,
      status: "draft", // Siempre empezar como borrador
      content: null,
    })
  }

  return (
    <>
      <DashboardHeader
        heading="Crear Qernium"
        text="Diseña una unidad de aprendizaje específica basada en la Taxonomía de Bloom"
      >
        <div className="flex gap-2">
          <Link href="/dashboard/qerniums">
            <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
          <Button
            onClick={handleGenerateRandom}
            className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
            disabled={isSubmitting}
          >
            <Atom className="mr-2 h-4 w-4" /> Generar Aleatorio
          </Button>
        </div>
      </DashboardHeader>
      <DashboardShell>
        {error && (
          <Alert variant="destructive" className="mb-6 bg-red-900/20 border-red-900/50 text-red-300">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 bg-green-900/20 border-green-900/50 text-green-300">
            <AlertTitle>Éxito</AlertTitle>
            <AlertDescription>
              {success}
              {createdId && (
                <div className="mt-2 flex items-center">
                  <span className="font-mono bg-black/30 px-2 py-1 rounded">{createdId}</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                          <Info className="h-4 w-4" />
                          <span className="sr-only">Información sobre el ID</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>ID alfanumérico de 9 posiciones (case sensitive)</p>
                        <p>Formato: QRN-XXXXXX</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)]">
          <CardHeader>
            <CardTitle>Formulario Básico</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Esta es una versión simplificada de la página de creación para diagnosticar el problema.</p>
            <div className="mt-4">
              <Button
                onClick={() => setLoading(!loading)}
                className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
              >
                {loading ? "Cargando..." : "Probar Interacción"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </DashboardShell>
    </>
  )
}
