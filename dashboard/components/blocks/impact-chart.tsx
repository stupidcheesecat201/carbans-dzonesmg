"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { dailyImpactData } from "@/lib/mock-data/overview"

const chartConfig = {
  co2e: {
    label: "CO₂e (kg)",
    color: "oklch(0.55 0.12 190)",
  },
} satisfies ChartConfig

export function ImpactChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tren Dampak CO₂e</CardTitle>
        <CardDescription>
          Emisi karbon yang dikurangi per hari (kg)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            data={dailyImpactData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
            }}
          >
            <CartesianGrid vertical={false} stroke="oklch(0.92 0.01 245)" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              stroke="oklch(0.55 0.02 245)"
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("id-ID", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              stroke="oklch(0.55 0.02 245)"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              type="monotone"
              dataKey="co2e"
              stroke="oklch(0.55 0.12 190)"
              strokeWidth={2}
              fill="oklch(0.55 0.12 190)"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
