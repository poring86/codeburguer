import { ApiProperty } from '@nestjs/swagger';
import { ConsumptionMethod } from '@prisma/client';
import { CartProductDto } from './cart-product.dto';

export class CreateOrderDto {
  @ApiProperty()
  customerName: string;

  @ApiProperty()
  customerCpf: string;

  @ApiProperty({ type: [CartProductDto] })
  products: CartProductDto[];

  @ApiProperty({ enum: ConsumptionMethod })
  consumptionMethod: ConsumptionMethod;

  @ApiProperty()
  slug: string;
}
