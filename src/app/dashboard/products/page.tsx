import { products as allProducts, user } from "@/lib/data"
import ProductTableClient from "./product-table-client"
import { PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardProductsPage() {
  const sellerProducts = allProducts.filter(p => p.sellerId === user.id)
  const categories = [...new Set(allProducts.map((p) => p.category))];

  return (
    <div>
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Produk Saya</h1>
                <p className="text-muted-foreground">Kelola inventaris rempah Anda.</p>
            </div>
            {/* The button to trigger the dialog is inside the client component */}
        </div>
        <ProductTableClient products={sellerProducts} categories={categories} />
    </div>
  )
}
