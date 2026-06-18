import { Order } from "../../domain/entities/Order";
import { OrderSummary } from "../../domain/entities/OrderSummary";
import { OrderDto } from "../models/OrderDto";
import { OrderSummaryDto } from "../models/OrderSummaryDto";
import { ProductMapper } from "./ProductMapper";

export class OrderMapper {
  static toDomain(dto: OrderDto): Order {
    return {
      id: dto.id,
      total: dto.total,
      discountAmount: dto.discountAmount,
      discountPercentage: dto.discountPercentage,
      finalTotal: dto.finalTotal,
      createdAt: new Date(dto.createdAt),
      updatedAt: new Date(dto.updatedAt),
      products: ProductMapper.toDomainList(dto.products),
    };
  }

  static toDomainList(dtos: OrderDto[]): Order[] {
    return dtos.map(OrderMapper.toDomain);
  }

  static summaryToDomain(dto: OrderSummaryDto): OrderSummary {
    return { ...dto };
  }
}
