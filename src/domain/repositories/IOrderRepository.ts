import { Order } from "domain/entities/Order";
import { OrderSummary } from "domain/entities/OrderSummary";

/**
 * Port the domain layer depends on to read/write orders.
 */
export interface IOrderRepository {
  getAll(): Promise<Order[]>;
  create(productIds: number[]): Promise<OrderSummary>;
  update(id: number, productIds: number[]): Promise<OrderSummary>;
  remove(id: number): Promise<void>;
}
