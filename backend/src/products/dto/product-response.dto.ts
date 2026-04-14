import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  imageUrl: string;

  @ApiProperty()
  ingredients: string[];

  @ApiProperty()
  restaurantId: string;

  @ApiProperty()
  menuCategoryId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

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
}
