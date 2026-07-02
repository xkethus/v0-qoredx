"use client"

import { useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QerniumPreviewModal } from "@/components/qernium-preview-modal"
import type { QerniumData } from "@/components/qernium-viewer"
import { Brain, Clock, Eye, FileText, Search, Video, BookOpen, Code, ArrowLeft, LinkIcon } from "lucide-react"
import Link from "next/link"
import { fetchQerniums, fetchQerniumContents } from "@/lib/services/data-service"
import { useToast } from "@/components/ui/use-toast"

export default function QerniumPreviewPage() {
  const searchParams = useSearchParams()
  const qerniumId = searchParams.get("id")
  const modalOpenedRef = useRef(false)
  const { toast } = useToast()

  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [selectedQernium, setSelectedQernium] = useState<QerniumData | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [qerniums, setQerniums] = useState<QerniumData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Cargar los datos de los qerniums
  useEffect(() => {
    const loadQerniumData = async () => {
      setIsLoading(true)
      try {
        // Cargar los qerniums
        const { data: qerniumsData, error: qerniumsError } = await fetchQerniums()
        if (qerniumsError) throw qerniumsError
        if (!qerniumsData) throw new Error("No se pudieron cargar los qerniums")

        // Cargar los contenidos de los qerniums
        const { data: contentsData, error: contentsError } = await fetchQerniumContents()
        if (contentsError) throw contentsError
        if (!contentsData) throw new Error("No se pudieron cargar los contenidos de los qerniums")

        // Combinar los datos para crear objetos QerniumData
        const combinedData: QerniumData[] = qerniumsData.map((qernium) => {
          // Buscar el contenido correspondiente
          const content = contentsData.find((c) => c.id === qernium.id)

          // Determinar el tipo de contenido
          let contentType: "document" | "video" | "quiz" | "assignment" | "link" = "document"
          if (content) {
            if (content.content.type === "video") contentType = "video"
            else if (content.content.type === "quiz") contentType = "quiz"
            else if (content.content.type === "tarea") contentType = "assignment"
            else if (content.content.type === "enlace") contentType = "link"
          }

          // Crear el objeto QerniumData
          return {
            id: qernium.id,
            title: qernium.title,
            description: qernium.description,
            bloomLevel: qernium.bloomLevel,
            actionVerb: qernium.actionVerb,
            estimatedTime: qernium.estimatedTime,
            content: {
              type: contentType,
              title: qernium.title,
              description: qernium.description,
              ...(contentType === "document" &&
                content?.content.type === "texto" && {
                  content: content.content.htmlContent || "",
                }),
              ...(contentType === "video" &&
                content?.content.type === "video" && {
                  videoUrl: content.content.videoUrl || "",
                  duration:
                    typeof content.content.duration === "number"
                      ? `${Math.floor(content.content.duration / 60)}:${(content.content.duration % 60).toString().padStart(2, "0")}`
                      : "0:00",
                  transcript: content.content.transcript || "",
                }),
              ...(contentType === "quiz" &&
                content?.content.type === "quiz" && {
                  questions: content.content.questions || [],
                  passingScore: content.content.passingScore || 70,
                }),
              ...(contentType === "assignment" &&
                content?.content.type === "tarea" && {
                  instructions: content.content.instructions || "",
                  dueDate: content.content.dueDate || "",
                  attachments:
                    content.content.deliverables?.map((d) => ({
                      name: d.description,
                      url: "#",
                      type: d.format.toLowerCase(),
                    })) || [],
                }),
              ...(contentType === "link" &&
                content?.content.type === "enlace" && {
                  url: content.content.url || "",
                  externalPlatform: content.content.externalPlatform || "",
                }),
            },
            skills: content?.skills || [],
            creatorId: "user1",
            creatorName: "Administrador del Sistema",
          }
        })

        setQerniums(combinedData)
      } catch (error) {
        console.error("Error loading qernium data:", error)
        toast({
          title: "Error",
          description: "No se pudieron cargar los datos de los qerniums",
          variant: "destructive",
        })
        setQerniums([])
      } finally {
        setIsLoading(false)
      }
    }

    loadQerniumData()
  }, [toast])

  // Filtrar qerniums según la pestaña activa, la búsqueda y el ID si está presente
  const filteredQerniums = qerniums.filter((qernium) => {
    // Si hay un ID específico, solo mostrar ese Qernium
    if (qerniumId && qernium.id !== qerniumId) {
      return false
    }

    const matchesTab =
      activeTab === "all" ||
      (activeTab === "document" && qernium.content.type === "document") ||
      (activeTab === "video" && qernium.content.type === "video") ||
      (activeTab === "quiz" && qernium.content.type === "quiz") ||
      (activeTab === "assignment" && qernium.content.type === "assignment") ||
      (activeTab === "link" && qernium.content.type === "link")

    const matchesSearch =
      qernium.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      qernium.description.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesTab && matchesSearch
  })

  // Si hay un ID específico y solo hay un Qernium filtrado, abrirlo automáticamente
  // Pero solo una vez para evitar bucles infinitos
  useEffect(() => {
    if (qerniumId && !modalOpenedRef.current && !isLoading) {
      const foundQernium = qerniums.find((q) => q.id === qerniumId)

      if (foundQernium) {
        setSelectedQernium(foundQernium)
        setIsPreviewOpen(true)
        modalOpenedRef.current = true
      } else if (qerniums.length > 0) {
        // Si no se encontró el qernium pero ya se cargaron los datos, abrir el modal con ID
        setIsPreviewOpen(true)
        modalOpenedRef.current = true
      }
    }
  }, [qerniumId, qerniums, isLoading])

  // Función para obtener el color de fondo según el nivel de Bloom
  const getBloomLevelColor = (level: string) => {
    switch (level) {
      case "remember":
        return "bg-blue-900/30 text-blue-300"
      case "understand":
        return "bg-green-900/30 text-green-300"
      case "apply":
        return "bg-yellow-900/30 text-yellow-300"
      case "analyze":
        return "bg-orange-900/30 text-orange-300"
      case "evaluate":
        return "bg-red-900/30 text-red-300"
      case "create":
        return "bg-purple-900/30 text-purple-300"
      default:
        return "bg-gray-900/30 text-gray-300"
    }
  }

  // Función para obtener el nombre del nivel de Bloom en español
  const getBloomLevelName = (level: string) => {
    switch (level) {
      case "remember":
        return "Recordar"
      case "understand":
        return "Comprender"
      case "apply":
        return "Aplicar"
      case "analyze":
        return "Analizar"
      case "evaluate":
        return "Evaluar"
      case "create":
        return "Crear"
      default:
        return level
    }
  }

  // Función para abrir el modal de vista previa
  const openPreview = (qernium: QerniumData) => {
    setSelectedQernium(qernium)
    setIsPreviewOpen(true)
  }

  // Función para cerrar el modal de vista previa
  const closePreview = () => {
    setIsPreviewOpen(false)
    // Si estamos en una URL con ID, volver a la vista general
    if (qerniumId) {
      window.history.pushState({}, "", "/dashboard/qerniums/preview")
    }
  }

  return (
    <>
      <DashboardHeader
        heading="Vista Previa de Qerniums"
        text="Explora los diferentes tipos de Qerniums disponibles en el sistema"
      >
        <Link href="/dashboard/qlusters/1">
          <Button variant="outline" className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver al Qluster
          </Button>
        </Link>
      </DashboardHeader>
      <DashboardShell>
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList className="bg-black/20 border border-purple-900/50">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300"
              >
                Todos
              </TabsTrigger>
              <TabsTrigger
                value="document"
                className="data-[state=active]:bg-cyan-900/20 data-[state=active]:text-cyan-300"
              >
                <FileText className="mr-2 h-4 w-4" />
                Documentos
              </TabsTrigger>
              <TabsTrigger
                value="video"
                className="data-[state=active]:bg-pink-900/20 data-[state=active]:text-pink-300"
              >
                <Video className="mr-2 h-4 w-4" />
                Videos
              </TabsTrigger>
              <TabsTrigger
                value="quiz"
                className="data-[state=active]:bg-amber-900/20 data-[state=active]:text-amber-300"
              >
                <Code className="mr-2 h-4 w-4" />
                Quizzes
              </TabsTrigger>
              <TabsTrigger
                value="assignment"
                className="data-[state=active]:bg-green-900/20 data-[state=active]:text-green-300"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Tareas
              </TabsTrigger>
              <TabsTrigger
                value="link"
                className="data-[state=active]:bg-blue-900/20 data-[state=active]:text-blue-300"
              >
                <LinkIcon className="mr-2 h-4 w-4" />
                Enlaces
              </TabsTrigger>
            </TabsList>
            <div className="relative w-full sm:w-[300px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar qerniums..."
                className="pl-8 border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center p-12">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-400 border-t-transparent"></div>
                <p className="text-sm text-muted-foreground">Cargando qerniums...</p>
              </div>
            </div>
          ) : (
            <TabsContent value="all" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {filteredQerniums.map((qernium) => (
                  <Card key={qernium.id} className="border-purple-900/50 bg-black/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl text-purple-300">{qernium.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{qernium.description}</CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-purple-300 hover:bg-purple-900/20"
                          onClick={() => openPreview(qernium)}
                        >
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Vista previa</span>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <Badge className={getBloomLevelColor(qernium.bloomLevel)}>
                            {qernium.actionVerb} ({getBloomLevelName(qernium.bloomLevel)})
                          </Badge>

                          <Badge variant="outline" className="border-purple-900/50 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {qernium.estimatedTime} min
                          </Badge>

                          {qernium.content.type === "document" && (
                            <Badge
                              variant="outline"
                              className="border-cyan-900/50 text-cyan-300 flex items-center gap-1"
                            >
                              <FileText className="h-3 w-3" /> Documento
                            </Badge>
                          )}

                          {qernium.content.type === "video" && (
                            <Badge
                              variant="outline"
                              className="border-pink-900/50 text-pink-300 flex items-center gap-1"
                            >
                              <Video className="h-3 w-3" /> Video
                            </Badge>
                          )}

                          {qernium.content.type === "quiz" && (
                            <Badge
                              variant="outline"
                              className="border-amber-900/50 text-amber-300 flex items-center gap-1"
                            >
                              <Code className="h-3 w-3" /> Quiz
                            </Badge>
                          )}

                          {qernium.content.type === "assignment" && (
                            <Badge
                              variant="outline"
                              className="border-green-900/50 text-green-300 flex items-center gap-1"
                            >
                              <BookOpen className="h-3 w-3" /> Tarea
                            </Badge>
                          )}

                          {qernium.content.type === "link" && (
                            <Badge
                              variant="outline"
                              className="border-blue-900/50 text-blue-300 flex items-center gap-1"
                            >
                              <LinkIcon className="h-3 w-3" /> Enlace
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-purple-300" />
                          <span className="text-sm">Habilidades:</span>
                          <div className="flex flex-wrap gap-1">
                            {qernium.skills.length > 0 ? (
                              qernium.skills.map((skill) => (
                                <Badge
                                  key={skill.id}
                                  variant="outline"
                                  className={`text-${skill.skillColor}-300 border-${skill.skillColor}-900/50`}
                                >
                                  {skill.subskillName}
                                </Badge>
                              ))
                            ) : (
                              <span className="text-xs text-muted-foreground">Sin habilidades asignadas</span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <div className="text-sm text-muted-foreground">Creado por: {qernium.creatorName}</div>
                          <Button
                            size="sm"
                            onClick={() => openPreview(qernium)}
                            className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                          >
                            <Eye className="mr-2 h-4 w-4" /> Ver Qernium
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredQerniums.length === 0 && (
                  <div className="col-span-2 p-8 text-center border border-dashed border-purple-900/50 rounded-md">
                    <p className="text-muted-foreground">No se encontraron Qerniums que coincidan con tu búsqueda.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          )}

          {/* Las demás pestañas mostrarán el mismo contenido pero filtrado por tipo */}
          {/* Contenido similar para las otras pestañas... */}
        </Tabs>
      </DashboardShell>

      {/* Modal de vista previa */}
      <QerniumPreviewModal
        isOpen={isPreviewOpen}
        onClose={closePreview}
        qernium={selectedQernium}
        qerniumId={qerniumId || undefined}
      />
    </>
  )
}
