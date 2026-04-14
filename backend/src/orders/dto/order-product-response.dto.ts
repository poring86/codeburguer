import { ApiProperty } from '@nestjs/swagger';

export class OrderProductResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  productId: string;

  @ApiProperty({
    type: 'object',
    properties: {
      name: { type: 'string' },
      imageUrl: { type: 'string' },
    },
  })
  product: {
    name: string;
    imageUrl: string;
  };

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  price: number;
}
