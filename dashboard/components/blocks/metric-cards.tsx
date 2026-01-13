"use client"

import * as React from "react"
import { IconTrendingUp } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { overviewStats } from "@/lib/mock-data/overview"

export function MetricCards() {
  const [period, setPeriod] = React.useState<"week" | "month">("week")

  return (
    <div className="space-y-4 px-4 lg:px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Metrik Utama</h2>
        <Tabs value={period} onValueChange={(v) => setPeriod(v as "week" | "month")}>
          <TabsList>
            <TabsTrigger value="week">Minggu</TabsTrigger>
            <TabsTrigger value="month">Bulan</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Total CO₂e Dikurangi</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {period === "week"
                ? `${overviewStats.totalCO2eReduced.week.toFixed(1)} kg`
                : `${overviewStats.totalCO2eReduced.month.toFixed(1)} kg`}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconTrendingUp />
                +{overviewStats.weeklyImpactGrowth}%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Meningkat di {period === 'week' ? 'minggu' : 'bulan'} ini <IconTrendingUp className="size-4" />
            </div>
            <div className="text-muted-foreground">
              Emisi karbon yang dihindari
            </div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Total Setoran Sampah</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {period === "week"
                ? overviewStats.totalWasteDeposits.week.toLocaleString()
                : overviewStats.totalWasteDeposits.month.toLocaleString()}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconTrendingUp />
                +15%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Pertumbuhan stabil <IconTrendingUp className="size-4" />
            </div>
            <div className="text-muted-foreground">
              Partisipasi komunitas meningkat
            </div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Bank Sampah Aktif</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {overviewStats.activeWasteBanks}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">Operasional</Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Semua sistem aktif
            </div>
            <div className="text-muted-foreground">
              Jaringan berkembang
            </div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Pertumbuhan Dampak Mingguan</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              +{overviewStats.weeklyImpactGrowth}%
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconTrendingUp />
                Akselerasi
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Momentum kuat <IconTrendingUp className="size-4" />
            </div>
            <div className="text-muted-foreground">
              Melampaui target
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
