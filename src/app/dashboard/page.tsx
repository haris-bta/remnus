import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DollarSign, Package, ShoppingCart, Activity } from "lucide-react"

const stats = [
  {
    title: "Total Pendapatan",
    value: "Rp 706.432.145",
    change: "+20.1% dari bulan lalu",
    icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Penjualan",
    value: "+12,234",
    change: "+19% dari bulan lalu",
    icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Produk Aktif",
    value: "573",
    change: "+201 sejak jam terakhir",
    icon: <Package className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Pesanan Tertunda",
    value: "32",
    change: "+2 sejak jam terakhir",
    icon: <Activity className="h-4 w-4 text-muted-foreground" />,
  },
]

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 font-headline">Dasbor Penjual</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
                <CardDescription>Catatan penjualan dan pembaruan terkini.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Aktivitas terbaru akan ditampilkan di sini.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
