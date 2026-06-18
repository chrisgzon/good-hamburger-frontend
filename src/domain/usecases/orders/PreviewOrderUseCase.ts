import { Product } from "domain/entities/Product";
import { DomainError } from "domain/errors/DomainError";
import { OrderTotals, calculateOrderTotals, validateOrderProducts } from "./orderRules";

export interface OrderPreview extends OrderTotals {
  errors: DomainError[];
}

/**
 * A use case with no repository: it never talks to the outside world.
 * Its only job is to give the UI a live receipt preview (and the same
 * validation messages the API would raise) before the person submits.
 */
export class PreviewOrderUseCase {
  execute(products: Product[]): OrderPreview {
    const errors = validateOrderProducts(products);
    const totals = calculateOrderTotals(products);
    return { ...totals, errors };
  }
}
