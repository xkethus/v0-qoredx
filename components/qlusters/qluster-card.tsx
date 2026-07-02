import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MoreHorizontal, Users, Atom, Calendar } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import Image from "next/image"

interface QlusterCardProps {
  qluster: {
    id: string
    title: string
    description: string
    progress: number
    color: string
    status: string
    qerniumsCount: number
    studentsCount: number
  }
}

export function QlusterCard({ qluster }: QlusterCardProps) {
  // Configuración de colores según el color del Qluster
  let borderColor = "border-purple-900/50"
  let shadowColor = "shadow-[0_0_15px_rgba(139,92,246,0.1)]"
  let progressColor = "bg-purple-600"
  let textColor = "text-purple-300"
  let bgHoverColor = "hover:bg-purple-900/20"

  if (qluster.color === "cyan") {
    borderColor = "border-cyan-900/50"
    shadowColor = "shadow-[0_0_15px_rgba(34,211,238,0.1)]"
    progressColor = "bg-cyan-600"
    textColor = "text-cyan-300"
    bgHoverColor = "hover:bg-cyan-900/20"
  } else if (qluster.color === "pink") {
    borderColor = "border-pink-900/50"
    shadowColor = "shadow-[0_0_15px_rgba(236,72,153,0.1)]"
    progressColor = "bg-pink-600"
    textColor = "text-pink-300"
    bgHoverColor = "hover:bg-pink-900/20"
  } else if (qluster.color === "amber") {
    borderColor = "border-amber-900/50"
    shadowColor = "shadow-[0_0_15px_rgba(251,191,36,0.1)]"
    progressColor = "bg-amber-600"
    textColor = "text-amber-300"
    bgHoverColor = "hover:bg-amber-900/20"
  }

  // Imagen de portada predeterminada según el color
  const defaultCoverImage =
    qluster.color === "cyan"
      ? "/abstract-blue-tech.png"
      : qluster.color === "pink"
        ? "/placeholder.svg?key=c264a"
        : qluster.color === "amber"
          ? "/placeholder.svg?key=o8ges"
          : "/placeholder.svg?key=4529q"

  // Configuración de la badge de estado
  let statusBadge
  if (qluster.status === "active") {
    statusBadge = <Badge className="bg-green-900/30 text-green-300 border-green-900/50">Activo</Badge>
  } else if (qluster.status === "scheduled") {
    statusBadge = <Badge className="bg-blue-900/30 text-blue-300 border-blue-900/50">Programado</Badge>
  } else if (qluster.status === "completed") {
    statusBadge = <Badge className="bg-purple-900/30 text-purple-300 border-purple-900/50">Completado</Badge>
  } else {
    statusBadge = <Badge className="bg-gray-900/30 text-gray-300 border-gray-700/50">Borrador</Badge>
  }

  return (
    <Card className={`${borderColor} bg-black/50 backdrop-blur-sm ${shadowColor} overflow-hidden`}>
      {/* Imagen de portada */}
      <div className="relative w-full h-40">
        <Image
          src={defaultCoverImage || "/placeholder.svg"}
          alt={qluster.title}
          fill
          className="object-cover"
          priority
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent`}></div>

        {/* Badge de estado en la esquina superior izquierda */}
        <div className="absolute top-2 left-2">{statusBadge}</div>

        <div className="absolute bottom-2 right-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0 bg-black/50 text-white hover:bg-black/70">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Menú</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-black/90 border-purple-900/50">
              <DropdownMenuItem className={`${textColor} ${bgHoverColor} focus:text-white`}>
                Editar Qluster
              </DropdownMenuItem>
              <DropdownMenuItem className={`${textColor} ${bgHoverColor} focus:text-white`}>
                Ver Detalles
              </DropdownMenuItem>
              <DropdownMenuItem className={`${textColor} ${bgHoverColor} focus:text-white`}>
                Gestionar Qerniums
              </DropdownMenuItem>
              <DropdownMenuItem className={`${textColor} ${bgHoverColor} focus:text-white`}>
                Duplicar Qluster
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-400 focus:bg-red-900/20 focus:text-red-300">
                Eliminar Qluster
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <CardHeader className="pb-2">
        <CardTitle className={`text-xl ${textColor}`}>{qluster.title}</CardTitle>
        <CardDescription className="line-clamp-2">{qluster.description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progreso</span>
              <span>{qluster.progress}%</span>
            </div>
            <Progress value={qluster.progress} className="h-2" indicatorClassName={progressColor} />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Atom className={`h-4 w-4 ${textColor}`} />
              <span>{qluster.qerniumsCount} Qerniums</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className={`h-4 w-4 ${textColor}`} />
              <span>{qluster.studentsCount} Estudiantes</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className={`h-4 w-4 ${textColor}`} />
              <span>Mayo - Julio</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2">
        <Link href={`/dashboard/qlusters/${qluster.id}`} className="w-full">
          <Button className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white">
            Gestionar
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
