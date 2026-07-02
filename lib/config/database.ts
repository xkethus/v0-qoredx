// Configuración para la base de datos
export const databaseConfig = {
  // Modo de datos: "mock" (datos en memoria), "json" (archivos JSON), "database" (base de datos real)
  mode: "json",

  // Configuración para el modo JSON
  jsonConfig: {
    // Ruta base para los archivos JSON
    basePath: "/data",

    // Nombres de los archivos JSON
    files: {
      qlusters: "qlusters.json",
      qerniums: "qerniums.json",
      skills: "skills.json",
      qerniumContents: "qernium-contents.json",
    },

    // Retraso de red simulado (en ms)
    networkDelay: 800,

    // Probabilidad de error simulado (0-1)
    errorProbability: 0.05,
  },

  // Configuración para el modo de base de datos real (para futuro uso)
  // No incluimos la URL de la base de datos aquí para evitar accesos desde el cliente
  databaseConfig: {
    // Tipo de base de datos: "postgres", "mysql", "mongodb", etc.
    type: "postgres",

    // Opciones adicionales
    options: {
      ssl: true,
      poolSize: 10,
    },
  },
}
