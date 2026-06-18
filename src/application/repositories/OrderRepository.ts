import { AxiosError } from "axios";
import { IOrderRepository } from "domain/repositories/IOrderRepository";
import { Order } from "domain/entities/Order";
import { OrderSummary } from "domain/entities/OrderSummary";
import { OrderDto } from "application/models/OrderDto";
import { OrderSummaryDto } from "application/models/OrderSummaryDto";
import { OrderRequestDto } from "application/models/OrderRequestDto";
import { ApiProblemDetails } from "application/models/ApiProblemDetails";
import { OrderMapper } from "application/mappers/OrderMapper";
import { httpClient } from "application/services/httpClient";
import { ApiError } from "application/services/ApiError";

/**
 * Adapter that satisfies IOrderRepository against the real GoodHamburger API.
 */
export class OrderRepository implements IOrderRepository {
  async getAll(): Promise<Order[]> {
    try {
      const { data } = await httpClient.get<OrderDto[]>("/orders");
      return OrderMapper.toDomainList(data);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }

  async create(productIds: number[]): Promise<OrderSummary> {
    const payload: OrderRequestDto = { items: productIds.map((productId) => ({ productId })) };
    try {
      const { data } = await httpClient.post<OrderSummaryDto>("/orders", payload);
      return OrderMapper.summaryToDomain(data);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }

  async update(id: number, productIds: number[]): Promise<OrderSummary> {
    const payload: OrderRequestDto = { items: productIds.map((productId) => ({ productId })) };
    try {
      const { data } = await httpClient.put<OrderSummaryDto>(`/orders/${id}`, payload);
      return OrderMapper.summaryToDomain(data);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await httpClient.delete(`/orders/${id}`);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }
}
