import { useCallback, useEffect, useState } from "react";
import { Order } from "domain/entities/Order";
import { ApiError } from "application/services/ApiError";
import { container } from "container";

/**
 * Loads and manages the list of placed orders (GET /orders), and exposes
 * a remove action backed by DeleteOrderUseCase (DELETE /orders/{id}).
 */
export function useOrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    setError(null);

    container.getOrders
      .execute()
      .then(setOrders)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Could not load order history."))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const removeOrder = async (id: number) => {
    await container.deleteOrder.execute(id);
    load();
  };

  return { orders, isLoading, error, reload: load, removeOrder };
}
