export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  stock: number;
  category: 'Manis' | 'Gurih' | 'Pedas' | 'Aromatik' | 'Herbal';
  images: string[];
  sellerId: string;
  createdAt: string;
  keyFeatures: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  buyerId: string;
  items: { productId: string; qty: number; price: number }[];
  totalPrice: number;
  status: 'pending' | 'paid' | 'shipped' | 'done';
  createdAt: string;
};
