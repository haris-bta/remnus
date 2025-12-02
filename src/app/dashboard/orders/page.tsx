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

function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

const orders = [
    {
        id: "ORD001",
        customer: "Liam Johnson",
        date: "2023-11-01",
        status: "shipped",
        total: 3904500,
    },
    {
        id: "ORD002",
        customer: "Olivia Smith",
        date: "2023-11-02",
        status: "pending",
        total: 2342700,
    },
    {
        id: "ORD003",
        customer: "Noah Williams",
        date: "2023-11-03",
        status: "done",
        total: 5466300,
    },
    {
        id: "ORD004",
        customer: "Emma Brown",
        date: "2023-11-04",
        status: "pending",
        total: 7028100,
    },
    {
        id: "ORD005",
        customer: "Ava Jones",
        date: "2023-11-05",
        status: "shipped",
        total: 8589900,
    },
]

const statusMap: { [key: string]: string } = {
  shipped: "Dikirim",
  done: "Selesai",
  pending: "Tertunda",
};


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
          <CardTitle>Pesanan Masuk</CardTitle>
          <CardDescription>Kelola dan lacak pesanan pelanggan.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Pesanan</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>
                  <span className="sr-only">Aksi</span>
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
                    <Badge variant={getStatusVariant(order.status) as any} className="capitalize">{statusMap[order.status]}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{formatRupiah(order.total)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Buka menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                        <DropdownMenuItem>Lihat Pesanan</DropdownMenuItem>
                        <DropdownMenuItem>Tandai sebagai Dikirim</DropdownMenuItem>
                        <DropdownMenuItem>Tandai sebagai Selesai</DropdownMenuItem>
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
