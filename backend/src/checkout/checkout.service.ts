import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';
import Stripe from 'stripe';

@Injectable()
export class CheckoutService {
  constructor(private prisma: PrismaService) {}

  private removeCpfPunctuation(cpf: string) {
    return cpf.replace(/[\.\-]/g, '');
  }

  async createStripeCheckout(input: CreateCheckoutDto) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new BadRequestException('Missing Stripe secret key');
    }

    const { products, orderId, slug, consumptionMethod, cpf, origin } = input;

    const productsWithPrices = await this.prisma.product.findMany({
      where: {
        id: {
          in: products.map((product) => product.id),
        },
      },
    });

    if (productsWithPrices.length !== products.length) {
      throw new BadRequestException('Some products were not found');
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });

    const searchParams = new URLSearchParams();
    searchParams.set('consumptionMethod', consumptionMethod);
    searchParams.set('cpf', this.removeCpfPunctuation(cpf));

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        success_url: `${origin}/${slug}/orders?${searchParams.toString()}`,
        cancel_url: `${origin}/${slug}/orders?${searchParams.toString()}`,
        metadata: {
          orderId: orderId.toString(),
        },
        line_items: products.map((product) => {
          const productWithPrice = productsWithPrices.find(
            (p) => p.id === product.id,
          );
          
          if (!productWithPrice) {
            throw new BadRequestException(`Product ${product.id} not found`);
          }

          // Ensure imageUrl is an absolute URL for Stripe
          const imageUrl = product.imageUrl.startsWith('/')
            ? `${origin}${product.imageUrl}`
            : product.imageUrl;

          return {
            price_data: {
              currency: 'brl',
              product_data: {
                name: product.name,
                images: [imageUrl],
              },
              unit_amount: Math.round(productWithPrice.price * 100),
            },
            quantity: product.quantity,
          };
        }),
      });

      return { url: session.url };
    } catch (error) {
      console.error('Stripe error:', error);
      throw new BadRequestException(error.message);
    }
  }

  async repayOrder(orderId: number, origin: string) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new BadRequestException('Missing Stripe secret key');
    }

    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        restaurant: true,
        orderProducts: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== 'PENDING') {
      throw new BadRequestException('Order is not in pending status');
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });

    const searchParams = new URLSearchParams();
    searchParams.set('consumptionMethod', order.consumptionMethod);
    searchParams.set('cpf', order.customerCpf);

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        success_url: `${origin}/${order.restaurant.slug}/orders?${searchParams.toString()}`,
        cancel_url: `${origin}/${order.restaurant.slug}/orders?${searchParams.toString()}`,
        metadata: {
          orderId: order.id.toString(),
        },
        line_items: order.orderProducts.map((orderProduct) => {
          // Ensure imageUrl is an absolute URL for Stripe
          const imageUrl = orderProduct.product.imageUrl.startsWith('/')
            ? `${origin}${orderProduct.product.imageUrl}`
            : orderProduct.product.imageUrl;

          return {
            price_data: {
              currency: 'brl',
              product_data: {
                name: orderProduct.product.name,
                images: [imageUrl],
              },
              unit_amount: Math.round(orderProduct.price * 100),
            },
            quantity: orderProduct.quantity,
          };
        }),
      });

      return { url: session.url };
    } catch (error) {
      console.error('Stripe error:', error);
      throw new BadRequestException(error.message);
    }
  }
}
