import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { OrdersModule } from './orders/orders.module';
import { CheckoutModule } from './checkout/checkout.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [PrismaModule, OrdersModule, CheckoutModule, RestaurantsModule, ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
