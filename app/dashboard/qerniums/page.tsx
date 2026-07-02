import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Button } from "@/components/ui/button"
import { PlusCircle, Search } from "lucide-react"
import { QerniumCard } from "@/components/qerniums/qernium-card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Datos de ejemplo para Qerniums
const mockQerniums = [
  {
    id: "qernium-1",
    title: "Fundamentos de la Mecánica Cuántica",
    description:
      "Introducción a los principios fundamentales de la mecánica cuántica y su importancia en la física moderna.",
    bloomLevel: "understand",
    actionVerb: "Explicar",
    status: "published",
    estimatedTime: 45,
    contentType: "texto",
    color: "purple",
  },
  {
    id: "qernium-2",
    title: "Ecuación de Schrödinger",
    description: "Estudio de la ecuación fundamental de la mecánica cuántica y sus aplicaciones.",
    bloomLevel: "apply",
    actionVerb: "Aplicar",
    status: "published",
    estimatedTime: 60,
    contentType: "video",
    color: "cyan",
  },
  {
    id: "qernium-3",
    title: "Entrelazamiento Cuántico",
    description:
      "Exploración del fenómeno de entrelazamiento cuántico y sus implicaciones para la información cuántica.",
    bloomLevel: "analyze",
    actionVerb: "Analizar",
    status: "published",
    estimatedTime: 50,
    contentType: "enlace",
    color: "purple",
  },
  {
    id: "qernium-4",
    title: "Computación Cuántica",
    description: "Introducción a los principios de la computación cuántica y sus aplicaciones potenciales.",
    bloomLevel: "evaluate",
    actionVerb: "Evaluar",
    status: "draft",
    estimatedTime: 70,
    contentType: "quiz",
    color: "pink",
  },
  {
    id: "qernium-5",
    title: "Sistema Solar",
    description: "Estudio detallado de los planetas, lunas y otros cuerpos del Sistema Solar.",
    bloomLevel: "understand",
    actionVerb: "Explicar",
    status: "published",
    estimatedTime: 55,
    contentType: "texto",
    color: "amber",
  },
  {
    id: "qernium-6",
    title: "Misiones Espaciales",
    description: "Historia y logros de las principales misiones espaciales humanas y robóticas.",
    bloomLevel: "remember",
    actionVerb: "Identificar",
    status: "draft",
    estimatedTime: 40,
    contentType: "video",
    color: "cyan",
  },
]

export default function QerniumsPage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Qerniums" text="Gestiona tus unidades de aprendizaje específicas.">
        <Link href="/dashboard/qerniums/create">
          <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white">
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Qernium
          </Button>
        </Link>
      </DashboardHeader>

      <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar Qerniums..."
            className="pl-8 bg-black/50 border-purple-900/50 focus-visible:ring-purple-500"
          />
        </div>
        <div className="flex-1"></div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Ordenar por:</span>
          <select className="bg-black/50 border border-purple-900/50 rounded-md text-sm p-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option>Más reciente</option>
            <option>Alfabético</option>
            <option>Nivel Bloom</option>
          </select>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="bg-black/20 border border-purple-900/50">
          <TabsTrigger value="all" className="data-[state=active]:bg-purple-900/20">
            Todos
          </TabsTrigger>
          <TabsTrigger value="published" className="data-[state=active]:bg-purple-900/20">
            Publicados
          </TabsTrigger>
          <TabsTrigger value="draft" className="data-[state=active]:bg-purple-900/20">
            Borradores
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockQerniums.map((qernium) => (
              <QerniumCard key={qernium.id} qernium={qernium} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="published" className="space-y-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockQerniums
              .filter((qernium) => qernium.status === "published")
              .map((qernium) => (
                <QerniumCard key={qernium.id} qernium={qernium} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="draft" className="space-y-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockQerniums
              .filter((qernium) => qernium.status === "draft")
              .map((qernium) => (
                <QerniumCard key={qernium.id} qernium={qernium} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
