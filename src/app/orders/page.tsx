import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const orders = [
    {
        id: "ORD001",
        date: "2023-10-28",
        status: "shipped",
        total: 45.98,
        items: "Ceylon Cinnamon, Alleppey Turmeric",
    },
    {
        id: "ORD002",
        date: "2023-10-25",
        status: "done",
        total: 12.99,
        items: "Green Cardamom Pods",
    },
    {
        id: "ORD003",
        date: "2023-10-22",
        status: "done",
        total: 19.99,
        items: "Kashmiri Saffron Threads",
    },
     {
        id: "ORD004",
        date: "2023-11-01",
        status: "pending",
        total: 23.97,
        items: "Smoked Paprika, Tellicherry Peppercorns, Hand-Picked Cloves",
    },
]

export default function OrdersPage() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case "shipped":
                return "default";
            case "done":
                return "secondary";
            case "pending":
                return "outline";
            default:
                return "secondary";
        }
    }
  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>My Orders</CardTitle>
          <CardDescription>A list of your past and current orders.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(order.status) as any} className="capitalize">{order.status}</Badge>
                  </TableCell>
                  <TableCell className="max-w-[300px] truncate">{order.items}</TableCell>
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
