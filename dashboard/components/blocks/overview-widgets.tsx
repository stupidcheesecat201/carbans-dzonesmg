import { Progress } from "@/components/ui/progress"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { categoryDistribution, onChainSummary } from "@/lib/mock-data/overview"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function CategoryImpact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dampak berdasarkan Kategori</CardTitle>
        <CardDescription>
          Pengurangan CO₂e berdasarkan jenis sampah (bulan)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {categoryDistribution.map((item) => (
          <div key={item.category} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.category}</span>
              <span className="text-muted-foreground">
                {item.co2e.toFixed(1)} kg ({item.percentage}%)
              </span>
            </div>
            <Progress value={item.percentage} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function OnChainStatus() {
  const total = onChainSummary.committed + onChainSummary.pending + onChainSummary.saved

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status On-Chain</CardTitle>
        <CardDescription>
          Ringkasan komitmen transaksi
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium">Diproses</p>
            <p className="text-2xl font-bold">{onChainSummary.committed}</p>
          </div>
          <Badge variant="default">Terverifikasi</Badge>
        </div>
        
        <Separator />
        
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium">Tertunda</p>
            <p className="text-2xl font-bold">{onChainSummary.pending}</p>
          </div>
          <Badge variant="outline">Diproses</Badge>
        </div>
        
        <Separator />
        
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium">Tersimpan</p>
            <p className="text-2xl font-bold">{onChainSummary.saved}</p>
          </div>
          <Badge variant="secondary">Lokal</Badge>
        </div>
        
        <Separator />
        
        <div className="pt-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Total Transaksi</span>
            <span className="font-semibold text-foreground">{total}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
