import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { Product } from '../products/entities/product.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/get-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('cart')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getItems(@GetUser() user: User) {
    return this.cartService.getItems(user);
  }

  @Post(':productId')
  addItem(
    @GetUser() user: User,
    @Param('productId') productId: number,
    @Body('quantity') quantity: number,
  ) {
    const product = new Product();
    product.id = productId;
    return this.cartService.addItem(user, product, quantity);
  }

  @Delete(':productId')
  removeItem(@GetUser() user: User, @Param('productId') productId: number) {
    return this.cartService.removeItem(user, productId);
  }
}
