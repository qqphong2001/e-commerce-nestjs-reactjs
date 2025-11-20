import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { User } from '../users/entities/user.entity';
import { CartItem } from '../cart/entities/cart-item.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
@ApiTags('orders')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // giả sử user inject từ AuthGuard
  user: User;

  @Post('checkout')
  checkout(@Body('cartItems') cartItems: CartItem[], @Body('shippingAddress') shippingAddress: string, @Body('paymentMethod') paymentMethod: string) {
    return this.ordersService.checkout(this.user, cartItems, shippingAddress, paymentMethod);
  }

  @Get()
  getOrders() {
    return this.ordersService.getOrders(this.user);
  }
}
