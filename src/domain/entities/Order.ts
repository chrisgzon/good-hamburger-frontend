import { Product } from "./Product";

/**
 * A placed order as returned by GET /orders.
 * Totals are always computed server-side; the frontend never recalculates
 * them for a persisted order, only for the live preview while building one.
 */
export interface Order {
  id: number;
  total: number;
  discountAmount: number;
  discountPercentage: number;
  finalTotal: number;
  createdAt: Date;
  updatedAt: Date;
  products: Product[];
}
