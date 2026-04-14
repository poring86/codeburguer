import { Controller, Get, Param } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { RestaurantsService } from './restaurants.service';
import { RestaurantResponseDto } from './dto/restaurant-response.dto';

@ApiTags('restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'The restaurants have been successfully fetched.',
    type: [RestaurantResponseDto],
  })
  async findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':slug')
  @ApiResponse({
    status: 200,
    description: 'The restaurant has been successfully fetched.',
    type: RestaurantResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Restaurant not found.' })
  async getBySlug(@Param('slug') slug: string) {
    return this.restaurantsService.getRestaurantBySlug(slug);
  }
}
