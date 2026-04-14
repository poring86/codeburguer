import { ApiProperty } from '@nestjs/swagger';

export class CartProductDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  quantity: number;
}
