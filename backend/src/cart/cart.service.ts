import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartRepo: Repository<CartItem>,
  ) {}

  async addItem(user: User, product: Product, quantity = 1): Promise<CartItem> {
    let item = await this.cartRepo.findOne({
      where: {
        user: { id: user.id },
        product: { id: product.id },
      },
    });
    if (item) {
      item.quantity += quantity;
    } else {
      item = this.cartRepo.create({ user, product, quantity });
    }
    return this.cartRepo.save(item);
  }

  getItems(user: User): Promise<CartItem[]> {
    return this.cartRepo.find({
      where: { user: { id: user.id } },
      relations: ['product'],
    });
  }

  async removeItem(
    user: User,
    productId: number,
    quantityToRemove = 1,
  ): Promise<void> {
    const item = await this.cartRepo.findOne({
      where: { user: { id: user.id }, product: { id: Number(productId) } },
    });
    console.log('Removing item:', item);
    if (!item) return;

    if (item.quantity > quantityToRemove) {
      item.quantity -= quantityToRemove;
      await this.cartRepo.save(item);
    } else {
      await this.cartRepo.remove(item);
    }
  }
}
