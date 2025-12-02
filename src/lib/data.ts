import type { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Batang Kayu Manis Ceylon',
    description: 'Rasakan cita rasa sejati dari kayu manis Ceylon yang lembut. Sempurna untuk memanggang, minuman, dan hidangan gurih di mana rasa manis yang halus dan kompleks diinginkan. Berbeda dengan kayu manis Cassia biasa, varietas Ceylon kami tidak terlalu pedas dan memiliki aroma yang lebih halus.',
    price: 140400,
    unit: '50g',
    stock: 150,
    category: 'Manis',
    images: ['https://picsum.photos/seed/101/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-01T10:00:00Z',
    keyFeatures: 'Kayu manis sejati, lembut dan manis, kadar kumarin rendah, sempurna untuk kue-kue halus'
  },
  {
    id: '2',
    name: 'Bubuk Kunyit Alleppey',
    description: 'Warna cerah dan kaya akan kurkumin, Bubuk Kunyit Alleppey kami menawarkan rasa hangat dan bersahaja. Bersumber dari perkebunan terbaik di Kerala, ideal untuk kari, susu emas, dan sebagai suplemen anti-inflamasi alami.',
    price: 101400,
    unit: '100g',
    stock: 200,
    category: 'Gurih',
    images: ['https://picsum.photos/seed/102/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-02T11:30:00Z',
    keyFeatures: 'Kandungan kurkumin tinggi, warna cerah, rasa bersahaja, bersumber dari Alleppey'
  },
  {
    id: '3',
    name: 'Bunga Lawang Organik',
    description: 'Polong berbentuk bintang yang indah ini memberikan rasa seperti licorice yang kuat. Bahan penting dalam pho Vietnam dan bubuk lima rempah Cina, juga menambahkan aroma yang indah untuk anggur rempah dan teh rempah.',
    price: 113100,
    unit: '40g',
    stock: 80,
    category: 'Aromatik',
    images: ['https://picsum.photos/seed/103/600/400'],
    sellerId: 'seller-456',
    createdAt: '2023-10-03T14:00:00Z',
    keyFeatures: 'Rasa licorice yang kuat, aromatik, penting untuk masakan Asia, polong utuh'
  },
  {
    id: '4',
    name: 'Cengkeh Pilihan',
    description: 'Sangat aromatik dan tajam, cengkeh utuh kami dipetik dengan tangan untuk kualitas terbaik. Gunakan untuk menancapkan pada ham liburan, memberi rasa pada acar, atau menambah kedalaman pada bumbu daging dan kari India. Sedikit saja sudah cukup.',
    price: 148200,
    unit: '50g',
    stock: 120,
    category: 'Aromatik',
    images: ['https://picsum.photos/seed/104/600/400'],
    sellerId: 'seller-789',
    createdAt: '2023-10-04T09:00:00Z',
    keyFeatures: 'Aroma intens, rasa tajam dan manis, dipetik tangan, serbaguna untuk hidangan manis dan gurih'
  },
  {
    id: '5',
    name: 'Paprika Asap Spanyol',
    description: 'Dibuat dari paprika yang dikeringkan perlahan di atas api kayu ek, paprika ini memiliki rasa asap yang kaya yang mengubah hidangan apa pun. Penting untuk paella dan chorizo, juga menambahkan sentuhan asap pada kentang panggang, telur, dan semur.',
    price: 93450,
    unit: '75g',
    stock: 300,
    category: 'Gurih',
    images: ['https://picsum.photos/seed/105/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-05T16:20:00Z',
    keyFeatures: 'Rasa asap yang kaya, warna merah cerah, Pimentón de la Vera, diimpor dari Spanyol'
  },
  {
    id: '6',
    name: 'Kapulaga Hijau',
    description: 'Dikenal sebagai "Ratu Rempah-rempah", kapulaga hijau memiliki profil rasa kompleks yang sitrus, mint, dan pedas. Bahan pokok dalam masakan India dan Skandinavia, meningkatkan segalanya mulai dari kopi dan teh hingga makanan yang dipanggang dan kari.',
    price: 202864,
    unit: '50g',
    stock: 95,
    category: 'Manis',
    images: ['https://picsum.photos/seed/106/600/400'],
    sellerId: 'seller-456',
    createdAt: '2023-10-06T18:00:00Z',
    keyFeatures: 'Rasa sitrus dan mint yang kompleks, sangat aromatik, polong hijau utuh, serbaguna'
  },
  {
    id: '7',
    name: 'Lada Hitam Tellicherry',
    description: 'Dianggap sebagai lada terbaik di dunia, lada Tellicherry dibiarkan lebih lama di pohon untuk mengembangkan rasa yang dalam, kaya, dan kompleks. Giling segar untuk panas yang tajam dan lebih bernuansa daripada lada hitam standar.',
    price: 124800,
    unit: '100g',
    stock: 180,
    category: 'Pedas',
    images: ['https://picsum.photos/seed/107/600/400'],
    sellerId: 'seller-789',
    createdAt: '2023-10-07T13:10:00Z',
    keyFeatures: 'Rasa yang berani dan kompleks, ukuran lada terbesar, sangat aromatik, giling segar untuk rasa terbaik'
  },
  {
    id: '8',
    name: 'Benang Saffron Kashmir',
    description: 'Rempah paling berharga di dunia, Saffron Kashmir kami menawarkan aroma bunga yang tak tertandingi dan warna kuning keemasan yang indah. Beberapa helai saja sudah cukup untuk menambahkan rasa mewah pada risotto, paella, dan makanan penutup.',
    price: 312214,
    unit: '1g',
    stock: 50,
    category: 'Aromatik',
    images: ['https://picsum.photos/seed/108/600/400'],
    sellerId: 'seller-123',
    createdAt: '2023-10-08T12:00:00Z',
    keyFeatures: 'Saffron kualitas tertinggi, aroma bunga yang intens, warna cerah, bersumber dari Kashmir'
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
