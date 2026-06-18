import { IOrderRepository } from "domain/repositories/IOrderRepository";

export class DeleteOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  execute(orderId: number): Promise<void> {
    return this.orderRepository.remove(orderId);
  }
}
