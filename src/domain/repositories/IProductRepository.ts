import { Product } from "domain/entities/Product";

/**
 * Port the domain layer depends on to read products.
 * The concrete adapter (application/repositories/ProductRepository) implements
 * this against the real HTTP API; the domain never knows that detail exists.
 */
export interface IProductRepository {
  getAll(): Promise<Product[]>;
  getByCategory(categoryId: number): Promise<Product[]>;
}
