import { ApiProperty } from "@nestjs/swagger";
import { ConsumptionMethod } from "@prisma/client";
import { CheckoutCartProductDto } from "./checkout-cart-product.dto";

export class CreateCheckoutDto {
  @ApiProperty({ type: [CheckoutCartProductDto] })
  products: CheckoutCartProductDto[];

  @ApiProperty()
  orderId: number;

  @ApiProperty()
  slug: string;

  @ApiProperty({ enum: ConsumptionMethod })
  consumptionMethod: ConsumptionMethod;

  @ApiProperty()
  cpf: string;

  @ApiProperty()
  origin: string; // The NextJS application frontend origin URL
}
