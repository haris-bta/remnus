import type { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Ceylon Cinnamon Sticks',
    description: 'Experience the true, delicate flavor of Ceylon cinnamon. Perfect for baking, beverages, and savory dishes where a subtle, complex sweetness is desired. Unlike common Cassia cinnamon, our Ceylon variety is less spicy and has a more refined aroma.',
    price: 8.99,
    unit: '50g',
    stock: 150,
    category: 'Sweet',
    images: ['https://picsum.photos/seed/101/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-01T10:00:00Z',
    keyFeatures: 'True cinnamon, delicate and sweet, low coumarin levels, perfect for fine baking'
  },
  {
    id: '2',
    name: 'Alleppey Turmeric Powder',
    description: 'Vibrant in color and rich in curcumin, our Alleppey Turmeric Powder offers a warm, earthy flavor. Sourced from the best farms in Kerala, it is ideal for curries, golden milk, and as a natural anti-inflammatory supplement.',
    price: 6.50,
    unit: '100g',
    stock: 200,
    category: 'Savory',
    images: ['https://picsum.photos/seed/102/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-02T11:30:00Z',
    keyFeatures: 'High curcumin content, vibrant color, earthy flavor, sourced from Alleppey'
  },
  {
    id: '3',
    name: 'Organic Star Anise',
    description: 'These beautiful, star-shaped pods impart a powerful, licorice-like flavor. An essential ingredient in Vietnamese pho and Chinese five-spice powder, it also adds a wonderful aroma to mulled wine and spiced teas.',
    price: 7.25,
    unit: '40g',
    stock: 80,
    category: 'Aromatic',
    images: ['https://picsum.photos/seed/103/600/400'],
    sellerId: 'seller-456',
    createdAt: '2023-10-03T14:00:00Z',
    keyFeatures: 'Strong licorice flavor, aromatic, essential for Asian cuisine, whole pods'
  },
  {
    id: '4',
    name: 'Hand-Picked Cloves',
    description: 'Intensely aromatic and pungent, our whole cloves are hand-picked for quality. Use them to stud a holiday ham, flavor pickles, or add depth to meat rubs and Indian curries. A little goes a long way.',
    price: 9.50,
    unit: '50g',
    stock: 120,
    category: 'Aromatic',
    images: ['https://picsum.photos/seed/104/600/400'],
    sellerId: 'seller-789',
    createdAt: '2023-10-04T09:00:00Z',
    keyFeatures: 'Intense aroma, pungent and sweet flavor, hand-picked, versatile for sweet and savory dishes'
  },
  {
    id: '5',
    name: 'Smoked Spanish Paprika',
    description: 'Made from peppers slowly dried over an oak fire, this paprika has a rich, smoky flavor that transforms any dish. Essential for paella and chorizo, it also adds a smoky kick to roasted potatoes, eggs, and stews.',
    price: 5.99,
    unit: '75g',
    stock: 300,
    category: 'Savory',
    images: ['https://picsum.photos/seed/105/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-05T16:20:00Z',
    keyFeatures: 'Rich smoky flavor, vibrant red color, Pimentón de la Vera, imported from Spain'
  },
  {
    id: '6',
    name: 'Green Cardamom Pods',
    description: 'Known as the "Queen of Spices," green cardamom has a complex flavor profile that is citrusy, minty, and spicy. A staple in both Indian and Scandinavian cuisine, it elevates everything from coffee and tea to baked goods and curries.',
    price: 12.99,
    unit: '50g',
    stock: 95,
    category: 'Sweet',
    images: ['https://picsum.photos/seed/106/600/400'],
    sellerId: 'seller-456',
    createdAt: '2023-10-06T18:00:00Z',
    keyFeatures: 'Complex citrusy and minty flavor, highly aromatic, whole green pods, versatile'
  },
  {
    id: '7',
    name: 'Tellicherry Black Peppercorns',
    description: 'Considered the finest pepper in the world, Tellicherry peppercorns are left on the vine longer to develop a deep, rich, and complex flavor. Grind fresh for a bold, pungent heat that is more nuanced than standard black pepper.',
    price: 8.00,
    unit: '100g',
    stock: 180,
    category: 'Hot',
    images: ['https://picsum.photos/seed/107/600/400'],
    sellerId: 'seller-789',
    createdAt: '2023-10-07T13:10:00Z',
    keyFeatures: 'Bold and complex flavor, largest size peppercorns, highly aromatic, grind fresh for best taste'
  },
  {
    id: '8',
    name: 'Kashmiri Saffron Threads',
    description: 'The world\'s most precious spice, our Kashmiri Saffron offers an unmatched floral aroma and a beautiful golden-yellow color. A few threads are all you need to add luxurious flavor to risotto, paella, and desserts.',
    price: 19.99,
    unit: '1g',
    stock: 50,
    category: 'Aromatic',
    images: ['https://picsum.photos/seed/108/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-08T12:00:00Z',
    keyFeatures: 'Highest grade saffron, intense floral aroma, vibrant color, sourced from Kashmir'
  }
];

export const user = {
    id: 'user-abc',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    role: 'seller',
    address: '123 Spice Lane, Flavor Town, USA',
    phone: '555-123-4567'
};
