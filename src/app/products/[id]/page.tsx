"use client";

import { useState } from 'react';
import Image from 'next/image';
import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingBag, Minus, Plus } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import ProductCard from '@/components/product-card';

function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-square w-full">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  data-ai-hint="product image"
                />
              </div>
            </CardContent>
          </Card>
          {/* Add gallery for multiple images if available */}
        </div>
        <div className="space-y-6">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-4xl font-bold font-headline">{product.name}</h1>
          <p className="text-3xl font-bold text-primary">{formatRupiah(product.price)}</p>
          <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button size="icon" variant="outline" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                value={quantity}
                onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 h-10 text-center"
              />
              <Button size="icon" variant="outline" onClick={() => setQuantity(q => q + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg" onClick={handleAddToCart} className="flex-grow">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Tambah ke Keranjang
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            {product.stock > 0 ? `${product.stock} tersedia` : 'Stok habis'}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-24">
            <h2 className="text-3xl font-bold font-headline mb-8 text-center">Rempah Terkait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
        </div>
      )}
    </div>
  );
}
