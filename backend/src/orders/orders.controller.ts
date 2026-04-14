import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderResponseDto } from './dto/order-response.dto';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'The order has been successfully created.',
    type: OrderResponseDto,
  })
  async create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.createOrder(createOrderDto);
  }

  @Get(':cpf')
  @ApiResponse({
    status: 200,
    description: 'The orders have been successfully fetched.',
    type: [OrderResponseDto],
  })
  async findAllByCpf(@Param('cpf') cpf: string) {
    return this.ordersService.findAllByCpf(cpf);
  }
}
