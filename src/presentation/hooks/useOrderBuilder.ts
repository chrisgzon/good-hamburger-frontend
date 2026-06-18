import { useMemo, useState } from "react";
import { Product } from "domain/entities/Product";
import { OrderSummary } from "domain/entities/OrderSummary";
import { DomainError } from "domain/errors/DomainError";
import { ApiError } from "application/services/ApiError";
import { container } from "container";

interface UseOrderBuilderOptions {
  editingOrderId?: number;
  initialProducts?: Product[];
}

/**
 * Owns the in-progress order: which products are selected, the live
 * receipt preview (PreviewOrderUseCase, pure/client-side), and submission
 * to either CreateOrderUseCase or UpdateOrderUseCase depending on whether
 * we're editing an existing order.
 */
export function useOrderBuilder(options: UseOrderBuilderOptions = {}) {
  const [selected, setSelected] = useState<Product[]>(options.initialProducts ?? []);
  const [editingOrderId, setEditingOrderId] = useState<number | undefined>(options.editingOrderId);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const preview = useMemo(() => container.previewOrder.execute(selected), [selected]);

  const toggleProduct = (product: Product) => {
    setSubmitError(null);
    setSelected((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists ? current.filter((item) => item.id !== product.id) : [...current, product];
    });
  };

  const cancelEditing = () => {
    setEditingOrderId(undefined);
    setSelected([]);
    setSubmitError(null);
  };

  const placeOrder = async (): Promise<OrderSummary | null> => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const summary = editingOrderId
        ? await container.updateOrder.execute(editingOrderId, selected)
        : await container.createOrder.execute(selected);

      setSelected([]);
      setEditingOrderId(undefined);
      return summary;
    } catch (error) {
      const message =
        error instanceof ApiError || error instanceof DomainError
          ? error.message
          : "Could not place the order.";
      setSubmitError(message);
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    selected,
    toggleProduct,
    preview,
    placeOrder,
    isSubmitting,
    submitError,
    editingOrderId,
    cancelEditing,
  };
}
