"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  {
    name: "Lun",
    total: 400,
  },
  {
    name: "Mar",
    total: 300,
  },
  {
    name: "Mié",
    total: 500,
  },
  {
    name: "Jue",
    total: 280,
  },
  {
    name: "Vie",
    total: 590,
  },
  {
    name: "Sáb",
    total: 320,
  },
  {
    name: "Dom",
    total: 240,
  },
]

export function Overview() {
  return (
    <ChartContainer
      config={{
        total: {
          label: "Interacciones",
          color: "hsl(var(--chart-1))",
        },
      }}
      className="h-[200px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
