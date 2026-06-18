import { Product } from "../../entities/Product";
import { CategoryId, ExtraProductId } from "../../enums/Category";
import { DomainError } from "../../errors/DomainError";

/**
 * Pure business rules shared by every order-related use case.
 * These deliberately mirror GoodHamburger.Domain.Orders.Entities.OrderEntity
 * (OrderIsValid / ApplyDiscount / CalculateTotals) so the UI can give instant
 * feedback. The backend remains the single source of truth: it re-validates
 * and re-calculates everything when the request actually lands.
 */

export interface OrderTotals {
  total: number;
  discountPercentage: number;
  discountAmount: number;
  finalTotal: number;
}

export function validateOrderProducts(products: Product[]): DomainError[] {
  const errors: DomainError[] = [];

  if (products.length === 0) {
    errors.push(new DomainError("Orders.NotHasProducts", "Add at least one product to the order."));
    return errors;
  }

  const ids = products.map((product) => product.id);
  const hasDuplicates = new Set(ids).size !== ids.length;
  if (hasDuplicates) {
    errors.push(new DomainError("Orders.DuplicateProducts", "The order contains duplicate products."));
  }

  const sandwichCount = products.filter((product) => product.categoryId === CategoryId.Sandwiches).length;
  if (sandwichCount > 1) {
    errors.push(new DomainError("Orders.MoreThanOneSandwich", "An order can only contain one sandwich."));
  }

  return errors;
}

export function calculateOrderTotals(products: Product[]): OrderTotals {
  const hasSandwich = products.some((product) => product.categoryId === CategoryId.Sandwiches);
  const hasFries = products.some((product) => product.id === ExtraProductId.Fries);
  const hasSoftDrink = products.some((product) => product.id === ExtraProductId.SoftDrink);

  let discountPercentage = 0;
  if (hasSandwich && hasFries && hasSoftDrink) discountPercentage = 20;
  else if (hasSandwich && hasSoftDrink) discountPercentage = 15;
  else if (hasSandwich && hasFries) discountPercentage = 10;

  const total = products.reduce((sum, product) => sum + product.price, 0);
  const discountAmount = total * (discountPercentage / 100);
  const finalTotal = total - discountAmount;

  return { total, discountPercentage, discountAmount, finalTotal };
}
