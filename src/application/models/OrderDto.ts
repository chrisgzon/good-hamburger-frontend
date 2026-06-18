import { ProductDto } from "./ProductDto";

/**
 * Wire format exactly as returned by GET /orders
 * (GoodHamburger.BusinessLogic.Orders.OrderDto).
 */
export interface OrderDto {
  id: number;
  total: number;
  discountAmount: number;
  discountPercentage: number;
  finalTotal: number;
  createdAt: string;
  updatedAt: string;
  products: ProductDto[];
}
