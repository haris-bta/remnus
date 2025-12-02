import { products } from '@/lib/data';
import ProductCatalog from '@/components/product-catalog';
import { Icons } from '@/components/icons';

export default function Home() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground flex items-center justify-center gap-3">
          <Icons.Logo className="w-10 h-10 text-primary" />
          Selamat Datang di Rempah Nusantara
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Jelajahi dunia rasa otentik. Rempah-rempah segar dan paling aromatik dikirim langsung ke pintu Anda.
        </p>
      </header>
      <ProductCatalog products={products} categories={categories} />
    </div>
  );
}
