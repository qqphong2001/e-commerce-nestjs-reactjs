// src/products/products.seed.ts
import { DataSource } from 'typeorm';
import { Product } from './entities/product.entity';

export const seedProducts = async (dataSource: DataSource) => {
  const productRepo = dataSource.getRepository(Product);

  // Kiểm tra nếu đã có dữ liệu thì dừng
  const existing = await productRepo.count();
  if (existing > 0) return;

  const dummyProducts: Partial<Product>[] = [
    {
      name: 'Nike Air Max 90',
      description: 'Comfortable sneakers for everyday wear',
      price: 120.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Nike+Air+Max+90',
      stock: 10,
      category: 'Sneakers',
      isActive: true,
    },
    {
      name: 'Adidas Ultraboost',
      description: 'High performance running shoes',
      price: 150.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Adidas+Ultraboost',
      stock: 8,
      category: 'Sneakers',
      isActive: true,
    },
    {
      name: 'Levi’s Denim Jacket',
      description: 'Classic blue denim jacket',
      price: 80.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Levis+Jacket',
      stock: 5,
      category: 'Clothing',
      isActive: true,
    },
    {
      name: 'Ray-Ban Sunglasses',
      description: 'Stylish sunglasses for sunny days',
      price: 200.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Ray-Ban',
      stock: 15,
      category: 'Accessories',
      isActive: true,
    },
    {
      name: 'Apple Watch Series 8',
      description: 'Smartwatch with fitness tracking',
      price: 399.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Apple+Watch',
      stock: 7,
      category: 'Accessories',
      isActive: true,
    },
    {
      name: 'Puma Sports Shorts',
      description: 'Comfortable shorts for sports',
      price: 40.0,
      imageUrl: 'https://placehold.co/300x300.png?text=Puma+Shorts',
      stock: 12,
      category: 'Clothing',
      isActive: true,
    },
  ];

  await productRepo.save(dummyProducts);
  console.log('Seeded 6 products');
};
