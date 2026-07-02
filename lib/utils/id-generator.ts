/**
 * Genera un ID alfanumérico único de longitud específica
 * Utiliza letras mayúsculas, minúsculas y números (case sensitive)
 * @param length Longitud del ID (por defecto 9)
 * @returns ID alfanumérico único
 */
export function generateAlphanumericId(length = 9): string {
  // Caracteres permitidos: letras mayúsculas, minúsculas y números
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let result = ""

  // Crear un array de bytes aleatorios
  const randomValues = new Uint8Array(length)
  // Llenar el array con valores aleatorios
  window.crypto.getRandomValues(randomValues)

  // Convertir cada byte a un carácter del conjunto permitido
  for (let i = 0; i < length; i++) {
    // Asegurarse de que el índice esté dentro del rango de caracteres
    const randomIndex = randomValues[i] % characters.length
    result += characters.charAt(randomIndex)
  }

  return result
}

/**
 * Verifica si un ID tiene el formato alfanumérico correcto
 * @param id ID a verificar
 * @param length Longitud esperada del ID (por defecto 9)
 * @returns true si el ID tiene el formato correcto
 */
export function isValidAlphanumericId(id: string, length = 9): boolean {
  // Verificar longitud
  if (id.length !== length) return false

  // Verificar que solo contenga caracteres permitidos
  const validCharsRegex = /^[A-Za-z0-9]+$/
  return validCharsRegex.test(id)
}

/**
 * Genera un prefijo para diferentes tipos de entidades
 * @param entityType Tipo de entidad ('qernium', 'qluster', etc.)
 * @returns Prefijo para el ID
 */
export function generateEntityPrefix(entityType: "qernium" | "qluster" | "skill" | "user" | "content"): string {
  const prefixes = {
    qernium: "QRN",
    qluster: "QLS",
    skill: "SKL",
    user: "USR",
    content: "CNT",
  }

  return prefixes[entityType] || "GEN"
}

/**
 * Genera un ID completo con prefijo para una entidad específica
 * El formato es: PREFIX-XXXXXX (donde X son caracteres alfanuméricos)
 * @param entityType Tipo de entidad
 * @returns ID completo con prefijo
 */
export function generateEntityId(entityType: "qernium" | "qluster" | "skill" | "user" | "content"): string {
  const prefix = generateEntityPrefix(entityType)
  // Generamos 6 caracteres aleatorios para completar los 9 caracteres totales (incluyendo el prefijo)
  const randomPart = generateAlphanumericId(6)
  return `${prefix}-${randomPart}`
}

export function generateId(entityType: "QRN" | "QLS" | "SKL" | "USR" | "CNT"): string {
  return generateEntityId(entityType.toLowerCase() as "qernium" | "qluster" | "skill" | "user" | "content")
}
