/**
 * Lightweight result returned by the backend right after creating
 * or updating an order (POST /orders, PUT /orders/{id}).
 */
export interface OrderSummary {
  id: number;
  total: number;
  discountPercentage: number;
  discountAmount: number;
  finalTotal: number;
}
