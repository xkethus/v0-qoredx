"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Video, BookOpen, LinkIcon, Save, X } from "lucide-react"

// Definir los tipos para el contenido
export type ContentType = "document" | "video" | "quiz" | "assignment" | "link"

export interface QerniumContent {
  type: ContentType
  title: string
  content: string
  url?: string
  questions?: any[]
  // Otros campos específicos según el tipo
}

interface QerniumContentCreatorProps {
  initialContentType?: ContentType
  qerniumTitle?: string
  qerniumDescription?: string
  onSave: (content: QerniumContent) => void
  onCancel?: () => void
  embedded?: boolean
}

export default function QerniumContentCreator({
  initialContentType = "document",
  qerniumTitle = "",
  qerniumDescription = "",
  onSave,
  onCancel,
  embedded = false,
}: QerniumContentCreatorProps) {
  const [contentType, setContentType] = useState<ContentType>(initialContentType)
  const [title, setTitle] = useState(qerniumTitle)
  const [documentContent, setDocumentContent] = useState(qerniumDescription ? `<p>${qerniumDescription}</p>` : "")
  const [videoUrl, setVideoUrl] = useState("")
  const [linkUrl, setLinkUrl] = useState("")
  const [linkDescription, setLinkDescription] = useState("")
  const [assignmentInstructions, setAssignmentInstructions] = useState("")
  const [quizQuestions, setQuizQuestions] = useState<any[]>([
    {
      question: "",
      options: ["", "", "", ""],
      correctOption: 0,
    },
  ])

  const handleSave = () => {
    const content: QerniumContent = {
      type: contentType,
      title: title,
      content: "",
    }

    switch (contentType) {
      case "document":
        content.content = documentContent
        break
      case "video":
        content.content = "Video educativo"
        content.url = videoUrl
        break
      case "link":
        content.content = linkDescription
        content.url = linkUrl
        break
      case "assignment":
        content.content = assignmentInstructions
        break
      case "quiz":
        content.content = "Quiz interactivo"
        content.questions = quizQuestions
        break
    }

    onSave(content)
  }

  return (
    <div className={embedded ? "" : "container mx-auto py-6"}>
      {!embedded && (
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Crear Contenido de Qernium</h1>
          <p className="text-muted-foreground">Selecciona el tipo de contenido y completa la información</p>
        </div>
      )}

      <Tabs value={contentType} onValueChange={(value) => setContentType(value as ContentType)} className="space-y-4">
        <TabsList className="bg-black/20 border border-purple-900/50 grid grid-cols-5 h-auto">
          <TabsTrigger
            value="document"
            className="data-[state=active]:bg-purple-900/20 data-[state=active]:text-purple-300 py-2"
          >
            <FileText className="h-4 w-4 mr-2" /> Texto
          </TabsTrigger>
          <TabsTrigger
            value="video"
            className="data-[state=active]:bg-pink-900/20 data-[state=active]:text-pink-300 py-2"
          >
            <Video className="h-4 w-4 mr-2" /> Video
          </TabsTrigger>
          <TabsTrigger
            value="quiz"
            className="data-[state=active]:bg-amber-900/20 data-[state=active]:text-amber-300 py-2"
          >
            <FileText className="h-4 w-4 mr-2" /> Quiz
          </TabsTrigger>
          <TabsTrigger
            value="assignment"
            className="data-[state=active]:bg-green-900/20 data-[state=active]:text-green-300 py-2"
          >
            <BookOpen className="h-4 w-4 mr-2" /> Tarea
          </TabsTrigger>
          <TabsTrigger
            value="link"
            className="data-[state=active]:bg-blue-900/20 data-[state=active]:text-blue-300 py-2"
          >
            <LinkIcon className="h-4 w-4 mr-2" /> Enlace
          </TabsTrigger>
        </TabsList>

        <Card className="border-purple-900/50 bg-black/50 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.1)]">
          <CardHeader>
            <CardTitle>
              {contentType === "document" && "Contenido de Texto"}
              {contentType === "video" && "Contenido de Video"}
              {contentType === "quiz" && "Contenido de Quiz"}
              {contentType === "assignment" && "Contenido de Tarea"}
              {contentType === "link" && "Contenido de Enlace"}
            </CardTitle>
            <CardDescription>
              {contentType === "document" && "Crea contenido textual con formato enriquecido"}
              {contentType === "video" && "Agrega un video educativo desde YouTube u otra plataforma"}
              {contentType === "quiz" && "Crea un cuestionario interactivo para evaluar conocimientos"}
              {contentType === "assignment" && "Define una tarea o actividad para los estudiantes"}
              {contentType === "link" && "Agrega un enlace a un recurso externo"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título del Contenido</Label>
              <Input
                id="title"
                placeholder="Título descriptivo del contenido"
                className="border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <TabsContent value="document" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="document-content">Contenido</Label>
                <Textarea
                  id="document-content"
                  placeholder="Escribe el contenido aquí..."
                  className="min-h-[200px] border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                  value={documentContent}
                  onChange={(e) => setDocumentContent(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Puedes usar HTML básico para dar formato al texto (p, strong, em, ul, ol, li, etc.)
                </p>
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="video-url">URL del Video</Label>
                <Input
                  id="video-url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Ingresa la URL de un video de YouTube, Vimeo u otra plataforma compatible
                </p>
              </div>
              {videoUrl && (
                <div className="mt-4 border border-purple-900/50 rounded-md p-4">
                  <p className="text-sm font-medium mb-2">Vista previa:</p>
                  <div className="aspect-video bg-black/30 flex items-center justify-center">
                    <Video className="h-12 w-12 text-purple-300 opacity-50" />
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="quiz" className="space-y-4 mt-4">
              <div className="space-y-4">
                {quizQuestions.map((question, qIndex) => (
                  <div key={qIndex} className="border border-purple-900/50 rounded-md p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-medium">Pregunta {qIndex + 1}</h3>
                      {quizQuestions.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-red-300"
                          onClick={() => {
                            setQuizQuestions(quizQuestions.filter((_, i) => i !== qIndex))
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`question-${qIndex}`}>Pregunta</Label>
                      <Input
                        id={`question-${qIndex}`}
                        placeholder="Escribe la pregunta aquí..."
                        className="border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                        value={question.question}
                        onChange={(e) => {
                          const newQuestions = [...quizQuestions]
                          newQuestions[qIndex].question = e.target.value
                          setQuizQuestions(newQuestions)
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Opciones</Label>
                      {question.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            id={`option-${qIndex}-${oIndex}`}
                            name={`correct-option-${qIndex}`}
                            checked={question.correctOption === oIndex}
                            onChange={() => {
                              const newQuestions = [...quizQuestions]
                              newQuestions[qIndex].correctOption = oIndex
                              setQuizQuestions(newQuestions)
                            }}
                            className="h-4 w-4 text-purple-500 focus:ring-purple-500"
                          />
                          <Input
                            placeholder={`Opción ${oIndex + 1}`}
                            className="border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                            value={option}
                            onChange={(e) => {
                              const newQuestions = [...quizQuestions]
                              newQuestions[qIndex].options[oIndex] = e.target.value
                              setQuizQuestions(newQuestions)
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20 w-full"
                  onClick={() => {
                    setQuizQuestions([
                      ...quizQuestions,
                      {
                        question: "",
                        options: ["", "", "", ""],
                        correctOption: 0,
                      },
                    ])
                  }}
                >
                  Agregar Pregunta
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="assignment" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="assignment-instructions">Instrucciones de la Tarea</Label>
                <Textarea
                  id="assignment-instructions"
                  placeholder="Describe la tarea que deben realizar los estudiantes..."
                  className="min-h-[200px] border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                  value={assignmentInstructions}
                  onChange={(e) => setAssignmentInstructions(e.target.value)}
                />
              </div>
            </TabsContent>

            <TabsContent value="link" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="link-url">URL del Recurso</Label>
                <Input
                  id="link-url"
                  placeholder="https://..."
                  className="border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="link-description">Descripción</Label>
                <Textarea
                  id="link-description"
                  placeholder="Describe el recurso y por qué es relevante..."
                  className="min-h-[100px] border-purple-900/50 bg-black/50 focus-visible:ring-purple-500"
                  value={linkDescription}
                  onChange={(e) => setLinkDescription(e.target.value)}
                />
              </div>
            </TabsContent>

            <div className="flex justify-end gap-2 pt-4">
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  className="border-purple-900/50 text-purple-300 hover:bg-purple-900/20"
                  onClick={onCancel}
                >
                  <X className="mr-2 h-4 w-4" /> Cancelar
                </Button>
              )}
              <Button
                type="button"
                className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                onClick={handleSave}
              >
                <Save className="mr-2 h-4 w-4" /> Guardar Contenido
              </Button>
            </div>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  )
}
