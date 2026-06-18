import { IProductRepository } from "../../repositories/IProductRepository";
import { Product } from "../../entities/Product";

export class GetProductsByCategoryUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  execute(categoryId: number): Promise<Product[]> {
    return this.productRepository.getByCategory(categoryId);
  }
}
