import { Controller, Post, Body, Param } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post()
  async createStripeCheckout(@Body() createCheckoutDto: CreateCheckoutDto) {
    return this.checkoutService.createStripeCheckout(createCheckoutDto);
  }

  @Post(':orderId/repay')
  async repayOrder(
    @Param('orderId') orderId: string,
    @Body('origin') origin: string,
  ) {
    return this.checkoutService.repayOrder(Number(orderId), origin);
  }
}
