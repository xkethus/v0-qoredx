"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { useState } from "react"

export default function TestPage() {
  const [counter, setCounter] = useState(0)

  return (
    <>
      <DashboardHeader heading="Página de Prueba" text="Esta es una página simple para probar la navegación">
        <Button onClick={() => setCounter(counter + 1)}>Contador: {counter}</Button>
      </DashboardHeader>
      <DashboardShell>
        <Card>
          <CardHeader>
            <CardTitle>Prueba de Funcionamiento</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Si puedes ver esta página, entonces el problema es específico de la ruta de creación de qerniums.</p>
          </CardContent>
        </Card>
      </DashboardShell>
    </>
  )
}
