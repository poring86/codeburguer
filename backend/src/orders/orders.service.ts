import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  private removeCpfPunctuation(cpf: string) {
    return cpf.replace(/[\.\-]/g, '');
  }

  async createOrder(input: CreateOrderDto) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: {
        slug: input.slug,
      },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    const productsWithPrices = await this.prisma.product.findMany({
      where: {
        id: {
          in: input.products.map((product) => product.id),
        },
      },
    });

    const productsWithPricesAndQuantities = input.products.map((product) => ({
      productId: product.id,
      quantity: product.quantity,
      price: productsWithPrices.find((p) => p.id === product.id)!.price,
    }));

    const order = await this.prisma.order.create({
      data: {
        status: 'PENDING',
        customerName: input.customerName,
        customerCpf: this.removeCpfPunctuation(input.customerCpf),
        orderProducts: {
          createMany: {
            data: productsWithPricesAndQuantities,
          },
        },
        total: productsWithPricesAndQuantities.reduce(
          (acc, product) => acc + product.price * product.quantity,
          0,
        ),
        consumptionMethod: input.consumptionMethod,
        restaurantId: restaurant.id,
      },
    });

    return order;
  }

  async findAllByCpf(cpf: string) {
    return this.prisma.order.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      where: {
        customerCpf: this.removeCpfPunctuation(cpf),
      },
      include: {
        restaurant: {
          select: {
            name: true,
            avatarImageUrl: true,
          },
        },
        orderProducts: {
          include: {
            product: true,
          },
        },
      },
    });
  }
}
