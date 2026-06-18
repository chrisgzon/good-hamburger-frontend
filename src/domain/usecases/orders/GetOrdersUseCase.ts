import { IOrderRepository } from "domain/repositories/IOrderRepository";
import { Order } from "domain/entities/Order";

export class GetOrdersUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  execute(): Promise<Order[]> {
    return this.orderRepository.getAll();
  }
}
