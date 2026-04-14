import { ApiProperty } from '@nestjs/swagger';

export class CheckoutCartProductDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  imageUrl: string;
}
