"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { fetchQerniumCompleteById, type QerniumComplete } from "@/lib/services/data-service"
import { AlertCircle, CheckCircle, Clock, FileText, Video, Link, ClipboardList, HelpCircle } from "lucide-react"

interface QerniumContentViewerProps {
  qerniumId: string | number
}

export function QerniumContentViewer({ qerniumId }: QerniumContentViewerProps) {
  const [qernium, setQernium] = useState<QerniumComplete | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("content")

  useEffect(() => {
    const loadQernium = async () => {
      setLoading(true)
      setError(null)

      try {
        const { data, error } = await fetchQerniumCompleteById(qerniumId)
        if (error) throw error
        if (!data) throw new Error("No se pudo cargar el contenido del qernium")

        setQernium(data)
      } catch (err) {
        console.error("Error loading qernium content:", err)
        setError(err instanceof Error ? err.message : "Error desconocido al cargar el contenido")
      } finally {
        setLoading(false)
      }
    }

    loadQernium()
  }, [qerniumId])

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

  // Función para obtener el icono según el tipo de contenido
  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case "texto":
        return <FileText className="h-5 w-5 text-blue-300" />
      case "video":
        return <Video className="h-5 w-5 text-red-300" />
      case "enlace":
        return <Link className="h-5 w-5 text-green-300" />
      case "tarea":
        return <ClipboardList className="h-5 w-5 text-amber-300" />
      case "quiz":
        return <HelpCircle className="h-5 w-5 text-purple-300" />
      default:
        return <FileText className="h-5 w-5 text-gray-300" />
    }
  }

  // Renderizar estado de carga
  if (loading) {
    return (
      <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)]">
        <CardHeader>
          <Skeleton className="h-8 w-3/4 bg-gray-700" />
          <Skeleton className="h-4 w-1/2 bg-gray-700 mt-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-4 w-full bg-gray-700" />
            <Skeleton className="h-4 w-full bg-gray-700" />
            <Skeleton className="h-4 w-3/4 bg-gray-700" />
            <Skeleton className="h-32 w-full bg-gray-700" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Renderizar error
  if (error) {
    return (
      <Alert variant="destructive" className="bg-red-900/20 border-red-900/50 text-red-300">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  // Renderizar cuando no hay datos
  if (!qernium) {
    return (
      <Alert className="bg-amber-900/20 border-amber-900/50 text-amber-300">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>No hay datos</AlertTitle>
        <AlertDescription>No se encontró el contenido del qernium solicitado.</AlertDescription>
      </Alert>
    )
  }

  // Renderizar contenido según el tipo
  const renderContent = () => {
    const content = qernium.contentDetail

    switch (content.type) {
      case "texto":
        return (
          <div className="space-y-4">
            <div
              className="prose prose-invert max-w-none prose-headings:text-purple-300 prose-a:text-cyan-300"
              dangerouslySetInnerHTML={{ __html: content.htmlContent }}
            />
            {content.references && content.references.length > 0 && (
              <div className="mt-8 pt-4 border-t border-gray-700">
                <h3 className="text-lg font-medium mb-2">Referencias</h3>
                <ul className="space-y-2">
                  {content.references.map((ref, index) => (
                    <li key={index} className="text-sm text-gray-400">
                      {ref.author} ({ref.year}). <em>{ref.title}</em>. {ref.publisher}.
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )

      case "video":
        return (
          <div className="space-y-4">
            <div className="aspect-video bg-black/50 rounded-lg overflow-hidden">
              <iframe
                src={content.videoUrl.replace("watch?v=", "embed/")}
                className="w-full h-full"
                allowFullScreen
                title={content.title}
              ></iframe>
            </div>
            <div className="flex items-center text-sm text-gray-400">
              <Clock className="h-4 w-4 mr-1" /> Duración: {content.duration} minutos
            </div>
            {content.transcript && (
              <div className="mt-4">
                <h3 className="text-lg font-medium mb-2">Transcripción</h3>
                <div
                  className="prose prose-invert max-w-none prose-sm"
                  dangerouslySetInnerHTML={{ __html: content.transcript }}
                />
              </div>
            )}
          </div>
        )

      case "quiz":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-400">Puntuación para aprobar: {content.passingScore}%</div>
              <Badge className="bg-purple-900/30 text-purple-300">
                {content.questions.length} {content.questions.length === 1 ? "pregunta" : "preguntas"}
              </Badge>
            </div>

            {content.questions.map((question, index) => (
              <div key={question.id} className="p-4 border border-gray-700 rounded-lg bg-black/30">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-medium">
                    {index + 1}. {question.question}
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    {question.points} {question.points === 1 ? "punto" : "puntos"}
                  </Badge>
                </div>

                {question.type === "text" ? (
                  <div className="mt-2">
                    <div className="p-3 border border-gray-700 rounded bg-black/20 text-gray-400 italic">
                      [Espacio para respuesta de texto]
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-2">
                    {question.options.map((option) => (
                      <div
                        key={option.id}
                        className="flex items-center p-3 border border-gray-700 rounded hover:bg-gray-900/30 cursor-pointer"
                      >
                        <div
                          className={`w-4 h-4 rounded-${
                            question.type === "single" ? "full" : "sm"
                          } border border-gray-500 mr-3`}
                        ></div>
                        <span>{option.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex justify-end mt-4">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
                <CheckCircle className="mr-2 h-4 w-4" /> Enviar Respuestas
              </Button>
            </div>
          </div>
        )

      case "tarea":
        return (
          <div className="space-y-6">
            <div
              className="prose prose-invert max-w-none prose-headings:text-amber-300 prose-a:text-cyan-300"
              dangerouslySetInnerHTML={{ __html: content.instructions }}
            />

            <div className="p-4 border border-amber-900/50 rounded-lg bg-amber-900/10">
              <h3 className="text-lg font-medium text-amber-300 mb-3">Entregables</h3>
              <ul className="space-y-2">
                {content.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start">
                    <div className="mt-1 mr-2">
                      {deliverable.required ? (
                        <Badge className="bg-amber-900/30 text-amber-300">Requerido</Badge>
                      ) : (
                        <Badge variant="outline" className="text-gray-400">
                          Opcional
                        </Badge>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{deliverable.description}</div>
                      <div className="text-sm text-gray-400">Formato: {deliverable.format}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center text-sm text-gray-400">
              <Clock className="h-4 w-4 mr-1" /> Fecha de entrega:{" "}
              {new Date(content.dueDate).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>

            {content.evaluationCriteria && (
              <div className="mt-4">
                <h3 className="text-lg font-medium mb-3">Criterios de Evaluación</h3>
                <div className="space-y-2">
                  {content.evaluationCriteria.map((criterion, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span>{criterion.criterion}</span>
                      <Badge variant="outline" className="text-gray-300">
                        {criterion.weight}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end mt-4">
              <Button className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600">
                <ClipboardList className="mr-2 h-4 w-4" /> Entregar Tarea
              </Button>
            </div>
          </div>
        )

      case "enlace":
        return (
          <div className="space-y-4">
            <div className="p-6 border border-green-900/50 rounded-lg bg-green-900/10 text-center">
              <Link className="h-12 w-12 text-green-300 mx-auto mb-3" />
              <h3 className="text-xl font-medium text-green-300 mb-2">Recurso Externo</h3>
              <p className="text-gray-400 mb-4">
                Este contenido se encuentra alojado en una plataforma externa. Haz clic en el botón para acceder.
              </p>
              <a
                href={content.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-green-900/30 hover:bg-green-900/50 text-green-300 rounded-md transition-colors"
              >
                Acceder al Recurso
              </a>
              {content.externalPlatform && (
                <div className="mt-3 text-sm text-gray-500">Plataforma: {content.externalPlatform}</div>
              )}
              {content.estimatedCompletionTime && (
                <div className="mt-1 text-sm text-gray-500">
                  Tiempo estimado: {content.estimatedCompletionTime} minutos
                </div>
              )}
            </div>
          </div>
        )

      default:
        return <div className="text-gray-400">Tipo de contenido no soportado.</div>
    }
  }

  return (
    <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)]">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          {getContentTypeIcon(qernium.contentDetail.type)}
          <Badge className={getBloomLevelColor(qernium.bloomLevel)}>{getBloomLevelName(qernium.bloomLevel)}</Badge>
          <Badge
            className={
              qernium.status === "published" ? "bg-green-900/30 text-green-300" : "bg-gray-800/50 text-gray-300"
            }
          >
            {qernium.status === "published" ? "Publicado" : "Borrador"}
          </Badge>
        </div>
        <CardTitle className="text-2xl text-purple-300">{qernium.title}</CardTitle>
        <CardDescription>{qernium.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-black/20 border border-purple-900/50 mb-4">
            <TabsTrigger
              value="content"
              className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300"
            >
              Contenido
            </TabsTrigger>
            <TabsTrigger
              value="skills"
              className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300"
            >
              Habilidades
            </TabsTrigger>
            <TabsTrigger
              value="metadata"
              className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300"
            >
              Metadatos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
            {renderContent()}
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            {qernium.skills.length === 0 ? (
              <div className="text-center p-6 text-gray-400">No hay habilidades asignadas a este qernium.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {qernium.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 border rounded-lg"
                    style={{ borderColor: `var(--${skill.skillColor}-500)` }}
                  >
                    <div className="flex items-center mb-2">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: `var(--${skill.skillColor}-500)` }}
                      ></div>
                      <h3 className="font-medium">{skill.skillName}</h3>
                    </div>
                    <div className="ml-5 mb-3 text-sm">{skill.subskillName}</div>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-700 rounded-full h-1.5 mr-2">
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${(skill.level / 4) * 100}%`,
                            backgroundColor: `var(--${skill.skillColor}-500)`,
                          }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium">{skill.level}/4</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="metadata" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-400">Verbo de Acción</h3>
                <p>{qernium.actionVerb}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-400">Tiempo Estimado</h3>
                <p>{qernium.estimatedTime} minutos</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-400">Qlusters</h3>
                {qernium.qlusters.length === 0 ? (
                  <p className="text-gray-500">No asignado a ningún qluster</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {qernium.qlusters.map((qluster, index) => (
                      <Badge key={index} variant="outline" className="bg-black/30">
                        {qluster}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-400">ID</h3>
                <p className="font-mono text-sm">{qernium.id}</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
