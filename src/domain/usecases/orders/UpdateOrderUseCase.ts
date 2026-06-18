import { IOrderRepository } from "domain/repositories/IOrderRepository";
import { Product } from "domain/entities/Product";
import { OrderSummary } from "domain/entities/OrderSummary";
import { validateOrderProducts } from "./orderRules";

export class UpdateOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(orderId: number, products: Product[]): Promise<OrderSummary> {
    const errors = validateOrderProducts(products);
    if (errors.length > 0) {
      throw errors[0];
    }

    const productIds = products.map((product) => product.id);
    return this.orderRepository.update(orderId, productIds);
  }
}
