"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SheetHeader, SheetTitle, SheetFooter, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}


export default function CartSheet() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  return (
    <>
      <SheetHeader>
        <SheetTitle className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6" />
          Keranjang Saya ({cartCount})
        </SheetTitle>
        <SheetDescription>
            Barang di keranjang belanja Anda.
        </SheetDescription>
      </SheetHeader>
      <div className="flex flex-col h-full">
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4 pr-6">
              <div className="flex flex-col gap-4">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        data-ai-hint="product image"
                      />
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">{formatRupiah(item.product.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                          className="h-8 w-16"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <p className="font-semibold">{formatRupiah(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto">
              <div className="w-full space-y-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Subtotal</span>
                  <span>{formatRupiah(cartTotal)}</span>
                </div>
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90">
                  Lanjut ke Checkout
                </Button>
              </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <ShoppingBag className="h-20 w-20 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">Keranjang Anda kosong</h3>
            <p className="text-muted-foreground">Tambahkan beberapa rempah untuk memulai!</p>
            <SheetTrigger asChild>
                <Button asChild className="mt-4">
                    <Link href="/">Lanjutkan Belanja</Link>
                </Button>
            </SheetTrigger>
          </div>
        )}
      </div>
    </>
  );
}
