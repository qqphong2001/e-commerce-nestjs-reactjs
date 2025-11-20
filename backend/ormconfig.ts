// ormconfig.ts
import { DataSource } from 'typeorm';
import { User } from './src/users/entities/user.entity';
import { Product } from './src/products/entities/product.entity';
import { CartItem } from './src/cart/entities/cart-item.entity';
import { Order } from './src/orders/entities/order.entity';
import { OrderItem } from './src/orders/entities/order-item.entity';
import * as dotenv from 'dotenv';
dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mariadb',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [User, Product, CartItem, Order, OrderItem],
  migrations: ['src/migrations/*.ts'],
});
