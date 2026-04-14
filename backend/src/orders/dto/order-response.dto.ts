import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus, ConsumptionMethod } from '@prisma/client';
import { OrderProductResponseDto } from './order-product-response.dto';

export class OrderResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  total: number;

  @ApiProperty({ enum: OrderStatus })
  status: OrderStatus;

  @ApiProperty({ enum: ConsumptionMethod })
  consumptionMethod: ConsumptionMethod;

  @ApiProperty()
  restaurantId: string;

  @ApiProperty({
    type: 'object',
    properties: {
      name: { type: 'string' },
      avatarImageUrl: { type: 'string' },
    },
  })
  restaurant: {
    name: string;
    avatarImageUrl: string;
  };

  @ApiProperty()
  customerName: string;

  @ApiProperty()
  customerCpf: string;

  @ApiProperty({ type: [OrderProductResponseDto] })
  orderProducts: OrderProductResponseDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
