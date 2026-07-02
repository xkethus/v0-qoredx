"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"

export function CalendarView() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  // Eventos de ejemplo
  const events = [
    { date: new Date(2025, 4, 10), title: "Examen de Física Cuántica", type: "test" },
    { date: new Date(2025, 4, 15), title: "Clase: Introducción a IA", type: "class" },
    { date: new Date(2025, 4, 20), title: "Entrega de Proyecto", type: "assignment" },
    { date: new Date(2025, 4, 25), title: "Reunión de Profesores", type: "meeting" },
  ]

  // Función para verificar si hay eventos en una fecha específica
  const hasEvent = (day: Date) => {
    return events.some(
      (event) =>
        event.date.getDate() === day.getDate() &&
        event.date.getMonth() === day.getMonth() &&
        event.date.getFullYear() === day.getFullYear(),
    )
  }

  // Función para obtener eventos de la fecha seleccionada
  const getEventsForDate = (day: Date) => {
    return events.filter(
      (event) =>
        event.date.getDate() === day.getDate() &&
        event.date.getMonth() === day.getMonth() &&
        event.date.getFullYear() === day.getFullYear(),
    )
  }

  // Función para obtener el color según el tipo de evento
  const getEventColor = (type: string) => {
    switch (type) {
      case "test":
        return "bg-red-900/30 text-red-300 border-red-900/50"
      case "class":
        return "bg-blue-900/30 text-blue-300 border-blue-900/50"
      case "assignment":
        return "bg-amber-900/30 text-amber-300 border-amber-900/50"
      case "meeting":
        return "bg-green-900/30 text-green-300 border-green-900/50"
      default:
        return "bg-purple-900/30 text-purple-300 border-purple-900/50"
    }
  }

  const selectedDateEvents = date ? getEventsForDate(date) : []

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="border border-purple-900/50 rounded-md p-3"
        modifiers={{
          event: (day) => hasEvent(day),
        }}
        modifiersClassNames={{
          event:
            "relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-1 after:w-1 after:rounded-full after:bg-purple-500",
        }}
      />
      <div>
        <h3 className="text-lg font-medium mb-2">
          {date?.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
        </h3>
        {selectedDateEvents.length > 0 ? (
          <div className="space-y-2">
            {selectedDateEvents.map((event, index) => (
              <Card key={index} className={`border ${getEventColor(event.type)}`}>
                <CardContent className="p-3">
                  <p className="font-medium">{event.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {event.date.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No hay eventos para este día.</p>
        )}
      </div>
    </div>
  )
}
