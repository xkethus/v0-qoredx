"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { PlusCircle } from "lucide-react"
import Link from "next/link"
import type { Qluster } from "@/lib/services/data-service"
import { QlusterCard } from "@/components/qlusters/qluster-card"

// Datos de ejemplo para Qlusters
const mockQlusters = [
  {
    id: "qluster1",
    title: "Física Cuántica",
    description: "Explora los fundamentos de la física cuántica y sus aplicaciones",
    progress: 75,
    color: "cyan",
    status: "active",
    qerniumsCount: 12,
    studentsCount: 45,
  },
  {
    id: "qluster2",
    title: "Inteligencia Artificial",
    description: "Aprende sobre los fundamentos y aplicaciones de la IA",
    progress: 30,
    color: "pink",
    status: "active",
    qerniumsCount: 8,
    studentsCount: 32,
  },
  {
    id: "qluster3",
    title: "Exploración Espacial",
    description: "Descubre los secretos del cosmos y la exploración espacial",
    progress: 10,
    color: "purple",
    status: "scheduled",
    qerniumsCount: 15,
    studentsCount: 28,
  },
  {
    id: "qluster4",
    title: "Programación Avanzada",
    description: "Domina técnicas avanzadas de programación y arquitectura de software",
    progress: 50,
    color: "amber",
    status: "active",
    qerniumsCount: 10,
    studentsCount: 38,
  },
]

export default function QlustersPage() {
  const [qlusters, setQlusters] = useState<Qluster[]>([])
  const [filteredQlusters, setFilteredQlusters] = useState<Qluster[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Cargar datos al montar el componente
  useEffect(() => {
    const loadQlusters = async () => {
      setIsLoading(true)
      setError(null)

      try {
        // const { data, error } = await fetchQlusters()
        const data = mockQlusters
        const error = null

        if (error) {
          throw error
        }

        if (data) {
          setQlusters(data)
          setFilteredQlusters(data)
        }
      } catch (err) {
        console.error("Error loading qlusters:", err)
        setError(err instanceof Error ? err.message : "Error desconocido al cargar los qlusters")
      } finally {
        setIsLoading(false)
      }
    }

    loadQlusters()
  }, [])

  // Filtrar qlusters cuando cambia la pestaña activa
  useEffect(() => {
    const filterQlusters = async () => {
      setIsLoading(true)
      setError(null)

      try {
        if (activeTab === "all") {
          setFilteredQlusters(qlusters)
        } else {
          // const { data, error } = await fetchQlustersByStatus(activeTab)
          const data = mockQlusters.filter((qluster) => qluster.status === activeTab)
          const error = null

          if (error) {
            throw error
          }

          if (data) {
            setFilteredQlusters(data)
          }
        }
      } catch (err) {
        console.error(`Error filtering qlusters by status ${activeTab}:`, err)
        setError(err instanceof Error ? err.message : "Error desconocido al filtrar los qlusters")
      } finally {
        setIsLoading(false)
      }
    }

    if (qlusters.length > 0) {
      filterQlusters()
    }
  }, [activeTab, qlusters])

  // Filtrar qlusters cuando cambia la búsqueda
  useEffect(() => {
    if (searchQuery.trim() === "") {
      // Si la búsqueda está vacía, mostrar todos los qlusters según la pestaña activa
      if (activeTab === "all") {
        setFilteredQlusters(qlusters)
      } else {
        setFilteredQlusters(qlusters.filter((qluster) => qluster.status === activeTab))
      }
    } else {
      // Filtrar por búsqueda y pestaña activa
      const filtered = qlusters.filter((qluster) => {
        const matchesSearch =
          qluster.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          qluster.description.toLowerCase().includes(searchQuery.toLowerCase())

        return activeTab === "all" ? matchesSearch : matchesSearch && qluster.status === activeTab
      })

      setFilteredQlusters(filtered)
    }
  }, [searchQuery, qlusters, activeTab])

  // Renderizar el componente
  return (
    <DashboardShell>
      <DashboardHeader heading="Qlusters" text="Gestiona tus bloques temáticos de aprendizaje.">
        <Link href="/dashboard/qlusters/create">
          <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white">
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Qluster
          </Button>
        </Link>
      </DashboardHeader>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredQlusters.map((qluster) => (
          <QlusterCard key={qluster.id} qluster={qluster} />
        ))}
      </div>
    </DashboardShell>
  )
}
