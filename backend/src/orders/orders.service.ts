import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { User } from '../users/entities/user.entity';
import { CartItem } from '../cart/entities/cart-item.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepo: Repository<OrderItem>,
  ) {}

  async checkout(user: User, cartItems: CartItem[], shippingAddress: string, paymentMethod: string) {
    const totalAmount = cartItems.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
    const order = this.orderRepo.create({ user, totalAmount, status: OrderStatus.PENDING, shippingAddress, paymentMethod });
    await this.orderRepo.save(order);

    const items = cartItems.map(item =>
      this.orderItemRepo.create({ order, product: item.product, quantity: item.quantity, price: item.product.price }),
    );
    await this.orderItemRepo.save(items);

    return order;
  }

  getOrders(user: User): Promise<Order[]> {
    return this.orderRepo.find({ where: { user }, relations: ['orderItems', 'orderItems.product'] });
  }
}
