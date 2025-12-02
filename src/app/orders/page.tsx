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
        date: "2023-10-28",
        status: "shipped",
        total: 718189,
        items: "Ceylon Cinnamon, Alleppey Turmeric",
    },
    {
        id: "ORD002",
        date: "2023-10-25",
        status: "done",
        total: 202864,
        items: "Green Cardamom Pods",
    },
    {
        id: "ORD003",
        date: "2023-10-22",
        status: "done",
        total: 312214,
        items: "Kashmiri Saffron Threads",
    },
     {
        id: "ORD004",
        date: "2023-11-01",
        status: "pending",
        total: 374358,
        items: "Smoked Paprika, Tellicherry Peppercorns, Hand-Picked Cloves",
    },
]

const statusMap: { [key: string]: string } = {
  shipped: "Dikirim",
  done: "Selesai",
  pending: "Menunggu",
};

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
          <CardTitle>Pesanan Saya</CardTitle>
          <CardDescription>Daftar pesanan Anda yang lalu dan saat ini.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Pesanan</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Barang</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(order.status) as any} className="capitalize">{statusMap[order.status]}</Badge>
                  </TableCell>
                  <TableCell className="max-w-[300px] truncate">{order.items}</TableCell>
                  <TableCell className="text-right">{formatRupiah(order.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
