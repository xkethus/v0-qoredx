import { NextResponse } from "next/server"
import { generateId } from "@/lib/utils/id-generator"

// Función para obtener todos los qerniums
export async function GET() {
  try {
    // Simulamos datos para desarrollo
    // En producción, aquí se conectaría a la base de datos
    const qerniums = [
      {
        id: "QRN-123456",
        title: "Introducción a la Física Cuántica",
        description: "Conceptos básicos de la física cuántica y sus aplicaciones",
        bloomLevel: "understand",
        actionVerb: "Explicar",
        estimatedTime: 45,
        qlusters: ["Física Avanzada", "Ciencias"],
        color: "purple",
        contentType: "texto",
        status: "published",
        coverImage: "/abstract-geometric-pattern.png",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      // Más qerniums de ejemplo...
    ]

    return NextResponse.json(qerniums)
  } catch (error) {
    console.error("Error fetching qerniums:", error)
    return NextResponse.json({ error: "Error al obtener los qerniums" }, { status: 500 })
  }
}

// Función para crear un nuevo qernium
export async function POST(request: Request) {
  try {
    const qerniumData = await request.json()

    // Generar un ID único para el qernium
    const id = generateId("QRN")

    // Crear el objeto qernium con los datos recibidos
    const newQernium = {
      id,
      ...qerniumData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // En producción, aquí se guardaría en la base de datos
    // Por ahora, solo devolvemos el objeto creado

    return NextResponse.json(newQernium)
  } catch (error) {
    console.error("Error creating qernium:", error)
    return NextResponse.json({ error: "Error al crear el qernium" }, { status: 500 })
  }
}
