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
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Sales",
    value: "+12,234",
    change: "+19% from last month",
    icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Active Products",
    value: "573",
    change: "+201 since last hour",
    icon: <Package className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Pending Orders",
    value: "32",
    change: "+2 since last hour",
    icon: <Activity className="h-4 w-4 text-muted-foreground" />,
  },
]

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 font-headline">Seller Dashboard</h1>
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
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>A log of recent sales and updates.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Recent activity will be shown here.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
