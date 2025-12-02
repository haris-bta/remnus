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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

const orders = [
    {
        id: "ORD001",
        customer: "Liam Johnson",
        date: "2023-11-01",
        status: "shipped",
        total: 250.00,
    },
    {
        id: "ORD002",
        customer: "Olivia Smith",
        date: "2023-11-02",
        status: "pending",
        total: 150.00,
    },
    {
        id: "ORD003",
        customer: "Noah Williams",
        date: "2023-11-03",
        status: "done",
        total: 350.00,
    },
    {
        id: "ORD004",
        customer: "Emma Brown",
        date: "2023-11-04",
        status: "pending",
        total: 450.00,
    },
    {
        id: "ORD005",
        customer: "Ava Jones",
        date: "2023-11-05",
        status: "shipped",
        total: 550.00,
    },
]

export default function DashboardOrdersPage() {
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
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Incoming Orders</CardTitle>
          <CardDescription>Manage and track customer orders.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(order.status) as any} className="capitalize">{order.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Order</DropdownMenuItem>
                        <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                        <DropdownMenuItem>Mark as Done</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
