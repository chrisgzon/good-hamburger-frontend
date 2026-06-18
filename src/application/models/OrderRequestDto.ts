/**
 * Wire format expected by the body of POST /orders and PUT /orders/{id}
 * (GoodHamburger.Api.Orders.Models.OrderItemsModel).
 */
export interface OrderItemRequestDto {
  productId: number;
}

export interface OrderRequestDto {
  items: OrderItemRequestDto[];
}
