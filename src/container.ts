import { ProductRepository } from "application/repositories/ProductRepository";
import { OrderRepository } from "application/repositories/OrderRepository";

import { GetAllProductsUseCase } from "domain/usecases/products/GetAllProductsUseCase";
import { GetProductsByCategoryUseCase } from "domain/usecases/products/GetProductsByCategoryUseCase";
import { GetOrdersUseCase } from "domain/usecases/orders/GetOrdersUseCase";
import { CreateOrderUseCase } from "domain/usecases/orders/CreateOrderUseCase";
import { UpdateOrderUseCase } from "domain/usecases/orders/UpdateOrderUseCase";
import { DeleteOrderUseCase } from "domain/usecases/orders/DeleteOrderUseCase";
import { PreviewOrderUseCase } from "domain/usecases/orders/PreviewOrderUseCase";

/**
 * Composition root: the single place in the app that knows concrete
 * implementations exist. Everything in domain/ only ever sees interfaces;
 * everything in presentation/ only ever sees use cases through this object.
 * Swapping the HTTP repositories for, say, an in-memory fake for tests
 * means touching only this file.
 */
const productRepository = new ProductRepository();
const orderRepository = new OrderRepository();

export const container = {
  getAllProducts: new GetAllProductsUseCase(productRepository),
  getProductsByCategory: new GetProductsByCategoryUseCase(productRepository),
  getOrders: new GetOrdersUseCase(orderRepository),
  createOrder: new CreateOrderUseCase(orderRepository),
  updateOrder: new UpdateOrderUseCase(orderRepository),
  deleteOrder: new DeleteOrderUseCase(orderRepository),
  previewOrder: new PreviewOrderUseCase(),
};
