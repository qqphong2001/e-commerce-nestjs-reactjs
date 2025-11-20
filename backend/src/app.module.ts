import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { AuthModule } from './auth/auth.module';

import { User } from './users/entities/user.entity';
import { Product } from './products/entities/product.entity';
import { CartItem } from './cart/entities/cart-item.entity';
import { Order } from './orders/entities/order.entity';
import { OrderItem } from './orders/entities/order-item.entity';
import * as crypto from 'crypto';
(global as any).crypto = crypto;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mariadb',
        host: config.get<string>('DB_HOST') || 'db',
        port: config.get<number>('DB_PORT') || 3306,
        username: config.get<string>('DB_USER') || 'root',
        password: config.get<string>('DB_PASS') || 'mypassword',
        database: config.get<string>('DB_NAME') || 'mydb',
        entities: [User, Product, CartItem, Order, OrderItem],
        synchronize: true,
        logging: true,
      }),
    }),
    UsersModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    AuthModule,
  ],
})
export class AppModule {}
