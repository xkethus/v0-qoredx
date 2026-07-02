import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,rgba(120,41,170,0.1),transparent_50%)]">
      <div className="container px-4 md:px-6 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400 mb-4">
          Qoredx
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-[800px]">
          Plataforma educativa para la gestión de aprendizaje
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/dashboard">
            <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white">
              Acceder al Dashboard
            </Button>
          </Link>
          <Link href="/student/dashboard">
            <Button variant="outline" className="border-purple-500 text-purple-300 hover:bg-purple-900/20">
              Vista de Estudiante
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
