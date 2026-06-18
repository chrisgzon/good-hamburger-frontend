import { useEffect, useState } from "react";
import { Product } from "domain/entities/Product";
import { ApiError } from "application/services/ApiError";
import { container } from "container";

/**
 * Loads the menu for a single category, refetching whenever it changes.
 * Exercises GET /products/sandwiches and GET /products/extras through
 * GetProductsByCategoryUseCase.
 */
export function useProducts(categoryId: number) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);

    container.getProductsByCategory
      .execute(categoryId)
      .then((result) => {
        if (isMounted) setProducts(result);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err instanceof ApiError ? err.message : "Could not load the menu.");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [categoryId]);

  return { products, isLoading, error };
}
