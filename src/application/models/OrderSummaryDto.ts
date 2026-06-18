/**
 * Wire format returned by POST /orders and PUT /orders/{id}
 * (the anonymous { Id, Total, DiscountPercentage, DiscountAmount, FinalTotal }
 * object built in OrdersController.Create / Update).
 */
export interface OrderSummaryDto {
  id: number;
  total: number;
  discountPercentage: number;
  discountAmount: number;
  finalTotal: number;
}
