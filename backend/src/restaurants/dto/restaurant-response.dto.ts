import { ApiProperty } from '@nestjs/swagger';
import { MenuCategoryResponseDto } from './menu-category-response.dto';

export class RestaurantResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  avatarImageUrl: string;

  @ApiProperty()
  coverImageUrl: string;

  @ApiProperty({ type: [MenuCategoryResponseDto] })
  menuCategories: MenuCategoryResponseDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
