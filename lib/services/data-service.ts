import { databaseConfig } from "@/lib/config/database"
import { generateEntityId } from "@/lib/utils/id-generator"

// Tipos para nuestros datos
export type BloomLevel = "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create"
export type QerniumStatus = "draft" | "published" | "archived"
export type QlusterStatus = "draft" | "scheduled" | "active" | "completed" | "archived"
export type QlusterVisibility = "private" | "public" | "restricted"
export type ContentType = "document" | "video" | "quiz" | "assignment"
export type ContentTypeQernium = "texto" | "video" | "enlace" | "tarea" | "quiz" // Tipos de contenido para Qerniums

// Interfaces para nuestros datos
export interface Skill {
  id: string
  name: string
  color: string
  subskills: Subskill[]
}

export interface Subskill {
  id: string
  name: string
}

export interface Qluster {
  id: string // Cambiado a string para usar IDs alfanuméricos
  title: string
  description: string
  startDate: string
  endDate: string
  classes: string[]
  students: number
  qerniums: number
  progress: number
  status: string
  color: string
  coverImage?: string | null
}

export interface Qernium {
  id: string // Cambiado a string para usar IDs alfanuméricos
  title: string
  description: string
  bloomLevel: BloomLevel
  actionVerb: string
  status: string
  estimatedTime: number
  qlusters: string[]
  color: string
  contentType: ContentTypeQernium
  coverImage?: string | null
}

// Interfaces para el contenido detallado de los qerniums
export interface QerniumContent {
  id: string // Cambiado a string para usar IDs alfanuméricos
  content: QerniumContentDetail
  skills: QerniumSkill[]
}

export interface QerniumSkill {
  id: string
  subskillId: string
  subskillName: string
  skillName: string
  skillColor: string
  level: number
}

export type QerniumContentDetail =
  | QerniumTextContent
  | QerniumVideoContent
  | QerniumQuizContent
  | QerniumTaskContent
  | QerniumLinkContent

export interface QerniumTextContent {
  type: "texto"
  title: string
  description: string
  htmlContent: string
  references?: Reference[]
}

export interface QerniumVideoContent {
  type: "video"
  title: string
  description: string
  videoUrl: string
  duration: number
  transcript?: string
}

export interface QerniumQuizContent {
  type: "quiz"
  title: string
  description: string
  questions: QuizQuestion[]
  passingScore: number
}

export interface QerniumTaskContent {
  type: "tarea"
  title: string
  description: string
  instructions: string
  deliverables: Deliverable[]
  dueDate: string
  evaluationCriteria?: EvaluationCriterion[]
}

export interface QerniumLinkContent {
  type: "enlace"
  title: string
  description: string
  url: string
  externalPlatform?: string
  estimatedCompletionTime?: number
}

export interface Reference {
  title: string
  author: string
  year: number
  publisher: string
  url?: string
}

export interface QuizQuestion {
  id: string
  question: string
  type: "single" | "multiple" | "text"
  options: QuizOption[]
  points: number
}

export interface QuizOption {
  id: string
  text: string
  isCorrect: boolean
}

export interface Deliverable {
  type: string
  description: string
  format: string
  required: boolean
}

export interface EvaluationCriterion {
  criterion: string
  weight: number
}

// Interfaces para el contenido completo de un qernium (metadatos + contenido detallado)
export interface QerniumComplete extends Qernium {
  contentDetail: QerniumContentDetail
  skills: QerniumSkill[]
}

// Simulación de retraso de red
const simulateNetworkDelay = (ms: number = databaseConfig.jsonConfig.networkDelay) =>
  new Promise((resolve) => setTimeout(resolve, ms))

// Simulación de error aleatorio (para probar manejo de errores)
const simulateRandomError = (probability: number = databaseConfig.jsonConfig.errorProbability): boolean => {
  return Math.random() < probability
}

// Función para construir la ruta del archivo JSON
const getJsonFilePath = (fileName: string): string => {
  return `${databaseConfig.jsonConfig.basePath}/${fileName}`
}

// Almacenamiento en memoria para simular la creación de nuevos elementos
const inMemoryQerniums: Qernium[] = []
const inMemoryQlusters: Qluster[] = []
const inMemoryQerniumContents: QerniumContent[] = []

// Servicio para cargar qlusters
export async function fetchQlusters(): Promise<{ data: Qluster[] | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Simular error aleatorio
    if (simulateRandomError()) {
      throw new Error("Error al cargar los qlusters. Por favor, inténtalo de nuevo.")
    }

    // Cargar datos desde el archivo JSON
    const response = await fetch(getJsonFilePath(databaseConfig.jsonConfig.files.qlusters))
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    const jsonData = await response.json()

    // Combinar datos del JSON con datos en memoria
    const combinedData = [...jsonData.qlusters, ...inMemoryQlusters]

    return { data: combinedData, error: null }
  } catch (error) {
    console.error("Error fetching qlusters:", error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para cargar qerniums
export async function fetchQerniums(): Promise<{ data: Qernium[] | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Simular error aleatorio
    if (simulateRandomError()) {
      throw new Error("Error al cargar los qerniums. Por favor, inténtalo de nuevo.")
    }

    // Cargar datos desde el archivo JSON
    const response = await fetch(getJsonFilePath(databaseConfig.jsonConfig.files.qerniums))
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    const jsonData = await response.json()

    // Combinar datos del JSON con datos en memoria
    const combinedData = [...jsonData.qerniums, ...inMemoryQerniums]

    return { data: combinedData, error: null }
  } catch (error) {
    console.error("Error fetching qerniums:", error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para cargar el contenido detallado de los qerniums
export async function fetchQerniumContents(): Promise<{ data: QerniumContent[] | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Simular error aleatorio
    if (simulateRandomError()) {
      throw new Error("Error al cargar el contenido de los qerniums. Por favor, inténtalo de nuevo.")
    }

    // Cargar datos desde el archivo JSON
    const response = await fetch(getJsonFilePath(databaseConfig.jsonConfig.files.qerniumContents))
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    const jsonData = await response.json()

    // Combinar datos del JSON con datos en memoria
    const combinedData = [...jsonData.qerniumContents, ...inMemoryQerniumContents]

    return { data: combinedData, error: null }
  } catch (error) {
    console.error("Error fetching qernium contents:", error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para cargar skills
export async function fetchSkills(): Promise<{ data: Skill[] | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Simular error aleatorio
    if (simulateRandomError()) {
      throw new Error("Error al cargar las habilidades. Por favor, inténtalo de nuevo.")
    }

    // Cargar datos desde el archivo JSON
    const response = await fetch(getJsonFilePath(databaseConfig.jsonConfig.files.skills))
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    const jsonData = await response.json()
    return { data: jsonData.skills, error: null }
  } catch (error) {
    console.error("Error fetching skills:", error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para cargar un qluster específico por ID
export async function fetchQlusterById(id: string): Promise<{ data: Qluster | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Cargar todos los qlusters
    const { data: qlusters, error } = await fetchQlusters()
    if (error) throw error
    if (!qlusters) throw new Error("No se encontraron qlusters")

    // Encontrar el qluster específico
    const qluster = qlusters.find((q) => q.id === id)
    if (!qluster) {
      throw new Error(`No se encontró el qluster con ID ${id}`)
    }

    return { data: qluster, error: null }
  } catch (error) {
    console.error(`Error fetching qluster with ID ${id}:`, error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

export async function fetchQerniumById(id: string) {
  try {
    // Simulamos un retraso para mostrar el estado de carga
    await new Promise((resolve) => setTimeout(resolve, 800))

    // En lugar de acceder directamente a la base de datos, hacemos una llamada a la API
    const response = await fetch(`/api/qerniums/${id}`)

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Error al obtener el qernium con ID ${id}`)
    }

    const data = await response.json()
    return { data, error: null }
  } catch (error) {
    console.error(`Error fetching qernium with ID ${id}:`, error)
    return { data: null, error: error instanceof Error ? error.message : "Error desconocido" }
  }
}

// Servicio para cargar el contenido detallado de un qernium específico por ID
export async function fetchQerniumContentById(
  id: string,
): Promise<{ data: QerniumContent | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay()

    // Cargar todos los contenidos de qerniums
    const { data: qerniumContents, error } = await fetchQerniumContents()
    if (error) throw error
    if (!qerniumContents) throw new Error("No se encontraron contenidos de qerniums")

    // Encontrar el contenido específico
    const qerniumContent = qerniumContents.find((q) => q.id === id)
    if (!qerniumContent) {
      throw new Error(`No se encontró el contenido del qernium con ID ${id}`)
    }

    return { data: qerniumContent, error: null }
  } catch (error) {
    console.error(`Error fetching qernium content with ID ${id}:`, error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para cargar un qernium completo (metadatos + contenido detallado) por ID
export async function fetchQerniumCompleteById(
  id: string,
): Promise<{ data: QerniumComplete | null; error: Error | null }> {
  try {
    // Cargar metadatos del qernium
    const { data: qernium, error: qerniumError } = await fetchQerniumById(id)
    if (qerniumError) throw qerniumError
    if (!qernium) throw new Error(`No se encontró el qernium con ID ${id}`)

    // Cargar contenido detallado del qernium
    const { data: qerniumContent, error: contentError } = await fetchQerniumContentById(id)
    if (contentError) throw contentError
    if (!qerniumContent) throw new Error(`No se encontró el contenido del qernium con ID ${id}`)

    // Combinar metadatos y contenido detallado
    const qerniumComplete: QerniumComplete = {
      ...qernium,
      contentDetail: qerniumContent.content,
      skills: qerniumContent.skills,
    }

    return { data: qerniumComplete, error: null }
  } catch (error) {
    console.error(`Error fetching complete qernium with ID ${id}:`, error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para filtrar qerniums por status
export async function fetchQerniumsByStatus(status: string): Promise<{ data: Qernium[] | null; error: Error | null }> {
  try {
    // Cargar todos los qerniums
    const { data: qerniums, error } = await fetchQerniums()
    if (error) throw error
    if (!qerniums) throw new Error("No se encontraron qerniums")

    // Filtrar por status
    const filteredQerniums = qerniums.filter((q) => q.status === status)

    return { data: filteredQerniums, error: null }
  } catch (error) {
    console.error(`Error fetching qerniums with status ${status}:`, error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para filtrar qlusters por status
export async function fetchQlustersByStatus(status: string): Promise<{ data: Qluster[] | null; error: Error | null }> {
  try {
    // Cargar todos los qlusters
    const { data: qlusters, error } = await fetchQlusters()
    if (error) throw error
    if (!qlusters) throw new Error("No se encontraron qlusters")

    // Filtrar por status
    const filteredQlusters = qlusters.filter((q) => q.status === status)

    return { data: filteredQlusters, error: null }
  } catch (error) {
    console.error(`Error fetching qlusters with status ${status}:`, error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Servicio para crear un nuevo qernium (simulado)
// Función para crear un qernium (versión cliente segura)
export async function createQernium(qerniumData: any) {
  try {
    // En lugar de acceder directamente a la base de datos, hacemos una llamada a la API
    const response = await fetch("/api/qerniums", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(qerniumData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Error al crear el qernium")
    }

    const data = await response.json()
    return { data, error: null }
  } catch (error) {
    console.error("Error creating qernium:", error)
    return { data: null, error: error instanceof Error ? error.message : "Error desconocido" }
  }
}

// Servicio para crear un nuevo qluster (simulado)
export async function createQluster(
  qlusterData: Omit<Qluster, "id">,
): Promise<{ data: Qluster | null; error: Error | null }> {
  try {
    // Simular retraso de red
    await simulateNetworkDelay(1500) // Un poco más largo para simular creación

    // Simular error aleatorio
    if (simulateRandomError()) {
      throw new Error("Error al crear el qluster. Por favor, inténtalo de nuevo.")
    }

    // Generar nuevo ID alfanumérico
    const newId = generateEntityId("qluster")

    // Crear nuevo qluster con ID generado
    const newQluster: Qluster = {
      ...qlusterData,
      id: newId,
    }

    // Añadir a la memoria
    inMemoryQlusters.push(newQluster)

    return { data: newQluster, error: null }
  } catch (error) {
    console.error("Error creating qluster:", error)
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) }
  }
}

// Función para generar un qernium aleatorio (para pruebas)
// Función para generar un qernium aleatorio (solo para desarrollo)
export function generateRandomQernium() {
  const bloomLevels: BloomLevel[] = ["remember", "understand", "apply", "analyze", "evaluate", "create"]
  const contentTypes: ContentTypeQernium[] = ["texto", "video", "enlace", "tarea", "quiz"]
  const colors = ["purple", "cyan", "pink", "amber", "blue", "green", "red", "orange", "yellow", "teal", "indigo"]

  const randomBloomLevel = bloomLevels[Math.floor(Math.random() * bloomLevels.length)]
  const verbsByLevel = {
    remember: ["Identificar", "Recordar", "Reconocer", "Listar", "Definir"],
    understand: ["Explicar", "Describir", "Interpretar", "Resumir", "Comprender"],
    apply: ["Aplicar", "Implementar", "Utilizar", "Ejecutar", "Resolver"],
    analyze: ["Analizar", "Examinar", "Comparar", "Diferenciar", "Categorizar"],
    evaluate: ["Evaluar", "Juzgar", "Valorar", "Criticar", "Justificar"],
    create: ["Crear", "Diseñar", "Desarrollar", "Formular", "Componer"],
  }

  const randomVerb = verbsByLevel[randomBloomLevel][Math.floor(Math.random() * verbsByLevel[randomBloomLevel].length)]

  return {
    title: `Qernium de ejemplo sobre ${randomVerb} conceptos`,
    description: `Este es un qernium generado automáticamente para ${randomVerb.toLowerCase()} conceptos importantes.`,
    bloomLevel: randomBloomLevel,
    actionVerb: randomVerb,
    estimatedTime: Math.floor(Math.random() * 36) * 5 + 5, // 5 a 180 minutos en incrementos de 5
    qlusters: ["Qluster de ejemplo", "Otro qluster"],
    color: colors[Math.floor(Math.random() * colors.length)],
    contentType: contentTypes[Math.floor(Math.random() * contentTypes.length)],
    coverImage: "/abstract-geometric-pattern.png",
  }
}
// Función para generar contenido aleatorio para un qernium (para pruebas)
export function generateRandomQerniumContent(qernium: Qernium): {
  contentDetail: QerniumContentDetail
  skills: QerniumSkill[]
} {
  // Generar contenido según el tipo
  let contentDetail: QerniumContentDetail

  switch (qernium.contentType) {
    case "texto":
      contentDetail = {
        type: "texto",
        title: qernium.title,
        description: qernium.description,
        htmlContent: `<h2>${qernium.title}</h2><p>${qernium.description}</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl.</p>`,
        references: [
          {
            title: "Referencia de ejemplo",
            author: "Autor Ejemplo",
            year: 2023,
            publisher: "Editorial Ejemplo",
          },
        ],
      }
      break
    case "video":
      contentDetail = {
        type: "video",
        title: qernium.title,
        description: qernium.description,
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        duration: Math.floor(Math.random() * 60) + 10,
        transcript: `<p>Transcripción del video sobre ${qernium.title}.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl.</p>`,
      }
      break
    case "quiz":
      contentDetail = {
        type: "quiz",
        title: qernium.title,
        description: qernium.description,
        questions: [
          {
            id: crypto.randomUUID(),
            question: "¿Pregunta de ejemplo 1?",
            type: "single",
            options: [
              { id: crypto.randomUUID(), text: "Opción correcta", isCorrect: true },
              { id: crypto.randomUUID(), text: "Opción incorrecta 1", isCorrect: false },
              { id: crypto.randomUUID(), text: "Opción incorrecta 2", isCorrect: false },
            ],
            points: 2,
          },
          {
            id: crypto.randomUUID(),
            question: "¿Pregunta de ejemplo 2?",
            type: "multiple",
            options: [
              { id: crypto.randomUUID(), text: "Opción correcta 1", isCorrect: true },
              { id: crypto.randomUUID(), text: "Opción incorrecta", isCorrect: false },
              { id: crypto.randomUUID(), text: "Opción correcta 2", isCorrect: true },
            ],
            points: 3,
          },
        ],
        passingScore: 70,
      }
      break
    case "tarea":
      contentDetail = {
        type: "tarea",
        title: qernium.title,
        description: qernium.description,
        instructions: `<p>Instrucciones para la tarea sobre ${qernium.title}.</p><ol><li>Paso 1</li><li>Paso 2</li><li>Paso 3</li></ol>`,
        deliverables: [
          {
            type: "document",
            description: "Documento principal",
            format: "PDF",
            required: true,
          },
          {
            type: "presentation",
            description: "Presentación opcional",
            format: "PPTX",
            required: false,
          },
        ],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 días desde ahora
        evaluationCriteria: [
          { criterion: "Calidad del contenido", weight: 40 },
          { criterion: "Originalidad", weight: 30 },
          { criterion: "Presentación", weight: 30 },
        ],
      }
      break
    case "enlace":
    default:
      contentDetail = {
        type: "enlace",
        title: qernium.title,
        description: qernium.description,
        url: "https://example.com/recurso-externo",
        externalPlatform: "Plataforma Externa",
        estimatedCompletionTime: qernium.estimatedTime,
      }
      break
  }

  // Generar habilidades aleatorias
  const skillColors = ["purple", "cyan", "pink", "amber", "blue", "green"]
  const skillNames = ["Pensamiento Crítico", "Comunicación Efectiva", "Resolución de Problemas", "Creatividad"]
  const subskillNames = [
    "Análisis de Argumentos",
    "Evaluación de Evidencia",
    "Comunicación Escrita",
    "Comunicación Oral",
    "Definición de Problemas",
    "Pensamiento Divergente",
  ]

  const numSkills = Math.floor(Math.random() * 2) + 1 // 1 o 2 habilidades
  const skills: QerniumSkill[] = []

  for (let i = 0; i < numSkills; i++) {
    const skillIndex = Math.floor(Math.random() * skillNames.length)
    const subskillIndex = Math.floor(Math.random() * subskillNames.length)
    const skillColor = skillColors[Math.floor(Math.random() * skillColors.length)]
    const level = Math.floor(Math.random() * 4) + 1 // Nivel entre 1 y 4

    skills.push({
      id: crypto.randomUUID(),
      subskillId: (subskillIndex + 1).toString(),
      subskillName: subskillNames[subskillIndex],
      skillName: skillNames[skillIndex],
      skillColor,
      level,
    })
  }

  return { contentDetail, skills }
}
